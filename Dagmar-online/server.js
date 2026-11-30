'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { URL } = require('node:url');
const quiz = require('./quiz-data');

const ROOT = __dirname;
const PUBLIC_DIR = path.join(ROOT, 'public');
const PRIVATE_DIR = path.join(ROOT, 'private-data');
const ANSWERS_FILE = path.join(PRIVATE_DIR, 'answers.json');

// Optional .env reader (no extra package required).
const envFile = path.join(ROOT, '.env');
if (fs.existsSync(envFile)) {
  for (const rawLine of fs.readFileSync(envFile, 'utf8').split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const index = line.indexOf('=');
    if (index < 1) continue;
    const key = line.slice(0, index).trim();
    let value = line.slice(index + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1);
    if (!process.env[key]) process.env[key] = value;
  }
}

const PORT = Number(process.env.PORT || 3000);
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';
const SESSION_SECRET = process.env.SESSION_SECRET || '';
const SESSION_MAX_AGE_SECONDS = 8 * 60 * 60;
// Vorschau ist in der lokalen Entwicklungsumgebung verfügbar, in Produktion automatisch deaktiviert.
const PREVIEW_ENABLED = process.env.NODE_ENV !== 'production';

if (!ADMIN_PASSWORD || ADMIN_PASSWORD.includes('HIER_EIN_')) {
  console.error('Bitte ADMIN_PASSWORD in der Datei .env setzen. Siehe README.md.');
  process.exit(1);
}
if (!SESSION_SECRET || SESSION_SECRET.includes('HIER_EIN_')) {
  console.error('Bitte SESSION_SECRET in der Datei .env setzen. Siehe README.md.');
  process.exit(1);
}

fs.mkdirSync(PRIVATE_DIR, { recursive: true, mode: 0o700 });
try { fs.chmodSync(PRIVATE_DIR, 0o700); } catch {}
if (!fs.existsSync(ANSWERS_FILE)) fs.writeFileSync(ANSWERS_FILE, '[]\n', { mode: 0o600 });
try { fs.chmodSync(ANSWERS_FILE, 0o600); } catch {}

function berlinDate(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: quiz.timeZone,
    year: 'numeric', month: '2-digit', day: '2-digit'
  }).formatToParts(date);
  const get = (type) => parts.find((part) => part.type === type)?.value;
  return `${get('year')}-${get('month')}-${get('day')}`;
}

function send(res, status, body, contentType = 'application/json; charset=utf-8', extraHeaders = {}) {
  res.writeHead(status, {
    'Content-Type': contentType,
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer',
    'X-Frame-Options': 'DENY',
    'Cache-Control': 'no-store',
    ...extraHeaders
  });
  res.end(body);
}

function json(res, status, data, extraHeaders = {}) {
  send(res, status, JSON.stringify(data), 'application/json; charset=utf-8', extraHeaders);
}

function readBody(req, maxBytes = 20 * 1024) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (chunk) => {
      data += chunk;
      if (Buffer.byteLength(data) > maxBytes) {
        reject(new Error('REQUEST_TOO_LARGE'));
        req.destroy();
      }
    });
    req.on('end', () => resolve(data));
    req.on('error', reject);
  });
}

function safeEqual(a, b) {
  const left = crypto.createHash('sha256').update(String(a)).digest();
  const right = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(left, right);
}

function signSession(expiry) {
  return crypto.createHmac('sha256', SESSION_SECRET).update(String(expiry)).digest('hex');
}

function isAdmin(req) {
  const cookies = Object.fromEntries((req.headers.cookie || '').split(';').map((part) => {
    const index = part.indexOf('=');
    return index < 0 ? ['', ''] : [part.slice(0, index).trim(), part.slice(index + 1).trim()];
  }).filter(([key]) => key));
  const token = cookies.quiz_admin || '';
  const dot = token.indexOf('.');
  if (dot < 1) return false;
  const expiryText = token.slice(0, dot);
  const signature = token.slice(dot + 1);
  const expiry = Number(expiryText);
  if (!Number.isFinite(expiry) || expiry < Math.floor(Date.now() / 1000)) return false;
  return safeEqual(signature, signSession(expiry));
}

function privateHeaders(req) {
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  return {
    'Set-Cookie': `quiz_admin=${req}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${SESSION_MAX_AGE_SECONDS}${secure}`
  };
}

async function readAnswers() {
  try {
    const content = await fs.promises.readFile(ANSWERS_FILE, 'utf8');
    const parsed = JSON.parse(content);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
}

let writeQueue = Promise.resolve();
function saveAnswer(entry) {
  writeQueue = writeQueue.then(async () => {
    const answers = await readAnswers();
    const existingIndex = answers.findIndex((item) => item.respondentId === entry.respondentId && item.questionId === entry.questionId);
    if (existingIndex >= 0) answers[existingIndex] = entry;
    else answers.push(entry);
    const tempFile = `${ANSWERS_FILE}.${process.pid}.tmp`;
    await fs.promises.writeFile(tempFile, `${JSON.stringify(answers, null, 2)}\n`, { mode: 0o600 });
    await fs.promises.rename(tempFile, ANSWERS_FILE);
    try { await fs.promises.chmod(ANSWERS_FILE, 0o600); } catch {}
  });
  return writeQueue;
}


function normalizeOption(value) {
  return String(value ?? '').normalize('NFC').replace(/\s+/gu, ' ').trim();
}

function getCorrectOptionIndexes(question) {
  const correct = new Set((Array.isArray(question.correctOptions) ? question.correctOptions : []).map(normalizeOption));
  const options = (Array.isArray(question.options) ? question.options : []).map((option) => String(option).trim());
  return options.reduce((indexes, option, index) => {
    if (correct.has(normalizeOption(option))) indexes.push(index);
    return indexes;
  }, []);
}

function solutionPayload(question) {
  return {
    solution: question.solution || 'Blindtext: Hier steht später der Lösungstext.',
    correctOptionIndexes: getCorrectOptionIndexes(question),
    // Für ältere Frontend-Versionen bleibt das Textfeld vorerst zusätzlich verfügbar.
    correctOptions: Array.isArray(question.correctOptions) ? question.correctOptions : []
  };
}

function questionPayload(question, base) {
  const category = quiz.categories.find((item) => item.id === question.categoryId) || { id: question.categoryId, name: `Kategorie ${question.categoryId}` };
  const options = (question.options || []).map((option) => String(option).trim()).filter(Boolean);
  if (!question.text.trim()) {
    return { ...base, state: 'question-missing', question: { id: question.id, date: question.date, category, text: '' } };
  }
  return {
    ...base,
    state: 'active',
    question: {
      id: question.id,
      date: question.date,
      category,
      text: question.text,
      type: question.type,
      options,
      configured: options.length >= 2,
      instructions: question.type === 'multiple' ? 'Mehrfachauswahl möglich.' : 'Bitte eine Antwort auswählen.'
    }
  };
}

function todayQuestion() {
  const today = berlinDate();
  const base = { today, startDate: quiz.startDate, endDate: quiz.endDate, previewAvailable: PREVIEW_ENABLED };
  const question = quiz.questions.find((item) => item.date === today);
  if (today < quiz.startDate) return { ...base, state: 'upcoming' };
  if (today > quiz.endDate) return { ...base, state: 'finished' };
  if (!question) return { ...base, state: 'missing-question' };
  return questionPayload(question, base);
}

function previewQuestion(day) {
  const today = berlinDate();
  const base = {
    today,
    startDate: quiz.startDate,
    endDate: quiz.endDate,
    previewAvailable: PREVIEW_ENABLED,
    preview: true
  };
  const question = quiz.questions.find((item) => item.id === day);
  if (!question) return { ...base, state: 'missing-question' };
  return questionPayload(question, base);
}

function adminPage(req, res) {
  if (!isAdmin(req)) {
    res.writeHead(302, { Location: '/admin/login', 'Cache-Control': 'no-store' });
    return res.end();
  }
  const file = path.join(PUBLIC_DIR, 'admin.html');
  fs.readFile(file, (error, content) => {
    if (error) return send(res, 500, 'Admin-Seite konnte nicht geladen werden.', 'text/plain; charset=utf-8');
    send(res, 200, content, 'text/html; charset=utf-8');
  });
}

function staticFile(res, filename) {
  const allowed = new Set(['index.html', 'styles.css', 'app.js', 'admin-login.html', 'admin.js', 'hintergrund.jpg']);
  if (!allowed.has(filename)) return send(res, 404, 'Nicht gefunden.', 'text/plain; charset=utf-8');
  fs.readFile(path.join(PUBLIC_DIR, filename), (error, content) => {
    if (error) return send(res, 404, 'Nicht gefunden.', 'text/plain; charset=utf-8');
    const type = filename.endsWith('.css') ? 'text/css; charset=utf-8'
      : filename.endsWith('.js') ? 'text/javascript; charset=utf-8'
      : filename.endsWith('.jpg') ? 'image/jpeg'
      : 'text/html; charset=utf-8';
    send(res, 200, content, type);
  });
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const pathname = url.pathname;

    if (req.method === 'GET' && pathname === '/') return staticFile(res, 'index.html');
    if (req.method === 'GET' && pathname === '/styles.css') return staticFile(res, 'styles.css');
    if (req.method === 'GET' && pathname === '/app.js') return staticFile(res, 'app.js');
    // Hintergrundfoto: Lege deine Bilddatei als public/hintergrund.jpg ab.
    if (req.method === 'GET' && pathname === '/hintergrund.jpg') return staticFile(res, 'hintergrund.jpg');
    if (req.method === 'GET' && pathname === '/admin.js') return staticFile(res, 'admin.js');
    if (req.method === 'GET' && pathname === '/admin/login') return staticFile(res, 'admin-login.html');
    if (req.method === 'GET' && pathname === '/admin') return adminPage(req, res);

    if (req.method === 'POST' && pathname === '/admin/login') {
      const raw = await readBody(req);
      const form = new URLSearchParams(raw);
      const submittedPassword = form.get('password') || '';
      if (!safeEqual(submittedPassword, ADMIN_PASSWORD)) {
        return send(res, 401, 'Passwort nicht korrekt. Bitte zurückgehen und erneut versuchen.', 'text/plain; charset=utf-8');
      }
      const expiry = Math.floor(Date.now() / 1000) + SESSION_MAX_AGE_SECONDS;
      const token = `${expiry}.${signSession(expiry)}`;
      return send(res, 303, '', 'text/plain; charset=utf-8', { ...privateHeaders(token), Location: '/admin' });
    }

    if (req.method === 'POST' && pathname === '/admin/logout') {
      if (!isAdmin(req)) return json(res, 401, { error: 'Nicht angemeldet.' });
      return send(res, 303, '', 'text/plain; charset=utf-8', { 'Set-Cookie': 'quiz_admin=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0', Location: '/admin/login' });
    }

    if (req.method === 'GET' && pathname === '/api/today') {
      if (url.searchParams.get('preview') === '1') {
        if (!PREVIEW_ENABLED) return json(res, 403, { error: 'Die Vorschau ist auf diesem Server deaktiviert.' });
        const day = Number(url.searchParams.get('day'));
        if (!Number.isInteger(day) || day < 1 || day > 24) return json(res, 400, { error: 'Bitte einen Tag zwischen 1 und 24 auswählen.' });
        return json(res, 200, previewQuestion(day));
      }
      return json(res, 200, todayQuestion());
    }

    if (req.method === 'GET' && pathname === '/api/solution') {
      const requestedId = Number(url.searchParams.get('id'));
      const original = quiz.questions.find((item) => item.id === requestedId);
      const isPreviewRequest = url.searchParams.get('preview') === '1';
      if (isPreviewRequest) {
        if (!PREVIEW_ENABLED) return json(res, 403, { error: 'Die Vorschau ist auf diesem Server deaktiviert.' });
        if (!original) return json(res, 404, { error: 'Für diesen Tag wurde keine Frage gefunden.' });
        return json(res, 200, solutionPayload(original));
      }
      const current = todayQuestion();
      if (current.state !== 'active' || current.question.id !== requestedId) return json(res, 404, { error: 'Für diesen Tag ist keine Lösung verfügbar.' });
      return json(res, 200, solutionPayload(original));
    }

    if (req.method === 'POST' && pathname === '/api/answer') {
      const bodyText = await readBody(req);
      let body;
      try { body = JSON.parse(bodyText); } catch { return json(res, 400, { error: 'Ungültige Anfrage.' }); }
      const current = todayQuestion();
      if (current.state !== 'active' || current.question.id !== Number(body.questionId)) return json(res, 403, { error: 'Antworten sind nur für die heutige Quizfrage möglich.' });
      const question = quiz.questions.find((item) => item.id === current.question.id);
      const options = (question.options || []).map((item) => String(item).trim()).filter(Boolean);
      if (options.length < 2) return json(res, 400, { error: 'Die Antwortmöglichkeiten wurden noch nicht eingetragen.' });
      const respondentId = String(body.respondentId || '');
      if (!/^[a-zA-Z0-9-]{20,80}$/.test(respondentId)) return json(res, 400, { error: 'Ungültige anonyme Kennung.' });
      let selected;
      if (question.type === 'multiple') {
        selected = Array.isArray(body.selected) ? [...new Set(body.selected.map(String))] : [];
      } else {
        selected = typeof body.selected === 'string' ? [body.selected] : [];
      }
      if (!selected.length || selected.some((answer) => !options.includes(answer))) return json(res, 400, { error: 'Bitte gültige Antwortmöglichkeiten auswählen.' });
      if (question.type !== 'multiple' && selected.length !== 1) return json(res, 400, { error: 'Bitte genau eine Antwort auswählen.' });
      const submittedAt = new Date().toISOString();
      await saveAnswer({ respondentId, questionId: question.id, date: current.today, selected, submittedAt });
      return json(res, 200, { ok: true, message: 'Deine Antwort wurde gespeichert.' });
    }

    if (req.method === 'GET' && pathname === '/api/admin/stats') {
      if (!isAdmin(req)) return json(res, 401, { error: 'Nicht angemeldet.' });
      const answers = await readAnswers();
      const statistics = quiz.questions.map((question) => {
        const questionAnswers = answers.filter((entry) => entry.questionId === question.id);
        const optionLabels = (question.options || []).map((option) => String(option).trim()).filter(Boolean);
        const optionCounts = optionLabels.map((label) => ({ label, count: questionAnswers.filter((entry) => (entry.selected || []).includes(label)).length }));
        return {
          id: question.id,
          date: question.date,
          categoryId: question.categoryId,
          text: question.text || 'Frage noch nicht eingetragen',
          responseCount: questionAnswers.length,
          options: optionCounts
        };
      });
      return json(res, 200, { generatedAt: new Date().toISOString(), totalResponses: answers.length, statistics });
    }

    return send(res, 404, 'Nicht gefunden.', 'text/plain; charset=utf-8');
  } catch (error) {
    if (error.message === 'REQUEST_TOO_LARGE') return json(res, 413, { error: 'Anfrage ist zu groß.' });
    console.error(error);
    return json(res, 500, { error: 'Interner Serverfehler.' });
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Adventsquiz läuft auf http://localhost:${PORT}`);
  console.log('Statistik: http://localhost:' + PORT + '/admin');
  console.log(`Quiz-Zeitraum: ${quiz.startDate} bis ${quiz.endDate} (${quiz.timeZone})`);
  console.log(`Vorschau-Modus: ${PREVIEW_ENABLED ? 'aktiv (lokal)' : 'deaktiviert'}`);
});
