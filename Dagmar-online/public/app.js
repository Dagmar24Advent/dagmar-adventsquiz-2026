'use strict';

const categoryLabel = document.getElementById('category-label');
const dayTitle = document.getElementById('day-title');
const content = document.getElementById('quiz-content');
const previewPanel = document.getElementById('preview-panel');
const previewStartControls = document.getElementById('preview-start-controls');
const previewNavigation = document.getElementById('preview-navigation');
const previewStartButton = document.getElementById('preview-start');
const previewDaySelect = document.getElementById('preview-day');
const previewPreviousButton = document.getElementById('preview-previous');
const previewNextButton = document.getElementById('preview-next');
const previewExitButton = document.getElementById('preview-exit');

let previewAvailable = false;
let previewMode = false;
let previewDay = 1;

for (let day = 1; day <= 24; day += 1) {
  const option = document.createElement('option');
  option.value = String(day);
  option.textContent = `${day}. Dezember`;
  previewDaySelect.append(option);
}

function dateTitle(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(Date.UTC(year, month - 1, day)));
}

function getRespondentId() {
  const key = 'adventsquiz-2026-respondent';
  try {
    let id = localStorage.getItem(key);
    if (!id) {
      id = typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;
      localStorage.setItem(key, id);
    }
    return id;
  } catch {
    return `${Date.now()}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;
  }
}

function showMessage(title, message) {
  categoryLabel.textContent = previewMode ? 'Vorschau · Adventsquiz 2026' : 'Adventsquiz 2026';
  dayTitle.textContent = title;
  const p = document.createElement('p');
  p.className = 'helper';
  p.textContent = message;
  content.replaceChildren(p);
}

function updatePreviewControls() {
  previewPanel.hidden = !previewAvailable;
  previewStartControls.hidden = previewMode;
  previewNavigation.hidden = !previewMode;
  previewPreviousButton.disabled = previewDay <= 1;
  previewNextButton.disabled = previewDay >= 24;
  previewDaySelect.value = String(previewDay);
}

function showNotice(message, kind) {
  let notice = content.querySelector('.notice');
  if (!notice) {
    notice = document.createElement('p');
    notice.className = 'notice';
    content.append(notice);
  }
  notice.textContent = message;
  notice.dataset.kind = kind;
}

function renderQuestion(data, isPreview = false) {
  const question = data.question;
  document.body.dataset.category = String(question.category.id);
  categoryLabel.textContent = isPreview ? `Vorschau · ${question.category.name}` : question.category.name;
  dayTitle.textContent = dateTitle(question.date);

  const questionText = document.createElement('p');
  questionText.className = 'question-text';
  questionText.textContent = question.text;

  const help = document.createElement('p');
  help.className = 'helper';
  help.textContent = isPreview
    ? `${question.instructions} Vorschau: Deine Antworten werden nicht in der Statistik gespeichert.`
    : question.instructions;

  content.replaceChildren(questionText, help);

  if (question.configured) {
    const fieldset = document.createElement('fieldset');
    fieldset.className = 'answer-list';
    fieldset.setAttribute('aria-label', 'Antwortmöglichkeiten');

    question.options.forEach((option, index) => {
      const label = document.createElement('label');
      label.className = 'answer-option';
      const input = document.createElement('input');
      input.type = question.type === 'multiple' ? 'checkbox' : 'radio';
      input.name = 'quiz-answer';
      input.value = option;
      input.id = `answer-${index}`;
      const text = document.createElement('span');
      text.textContent = option;
      label.append(input, text);
      fieldset.append(label);
    });

    const submitButton = document.createElement('button');
    submitButton.type = 'button';
    submitButton.textContent = isPreview ? 'Antwort testen (nicht speichern)' : 'Antwort speichern';
    submitButton.addEventListener('click', async () => {
      const selected = [...fieldset.querySelectorAll('input:checked')].map((input) => input.value);
      if (!selected.length) {
        showNotice('Bitte wähle zuerst eine Antwort aus.', 'error');
        return;
      }

      if (isPreview) {
        showNotice('Vorschau: Deine Auswahl wurde getestet, aber nicht in der Statistik gespeichert.', 'success');
        return;
      }

      submitButton.disabled = true;
      try {
        const response = await fetch('/api/answer', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ questionId: question.id, selected: question.type === 'multiple' ? selected : selected[0], respondentId: getRespondentId() })
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || 'Die Antwort konnte nicht gespeichert werden.');
        showNotice(result.message, 'success');
      } catch (error) {
        showNotice(error.message, 'error');
      } finally {
        submitButton.disabled = false;
      }
    });

    const answerForm = document.createElement('div');
    answerForm.append(fieldset, submitButton);
    content.append(answerForm);
  } else {
    const missing = document.createElement('div');
    missing.className = 'notice';
    missing.textContent = 'Die Antwortmöglichkeiten sind noch nicht eingetragen. Bitte ergänze sie im Bereich „Antwortmöglichkeiten“ in der Datei quiz-data.js.';
    content.append(missing);
  }

  const actions = document.createElement('div');
  actions.className = 'actions';
  const solutionButton = document.createElement('button');
  solutionButton.type = 'button';
  solutionButton.className = 'secondary';
  solutionButton.textContent = 'Lösung anzeigen';
  solutionButton.addEventListener('click', async () => {
    solutionButton.disabled = true;
    try {
      const previewParameter = isPreview ? '&preview=1' : '';
      const response = await fetch(`/api/solution?id=${question.id}${previewParameter}`);
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Der Lösungstext konnte nicht geladen werden.');
      let solution = content.querySelector('.solution');
      if (!solution) {
        solution = document.createElement('div');
        solution.className = 'solution';
        solution.setAttribute('role', 'status');
        content.append(solution);
      }
      solution.textContent = result.solution;

      // Die richtigen Antworten werden AUSSCHLIESSLICH nach Klick auf „Lösung anzeigen“ markiert.
      // Der Server liefert Antwort-Indizes; der Textvergleich ist ein Rückfall für ältere Datenstände.
      const correctIndexes = new Set(
        Array.isArray(result.correctOptionIndexes) ? result.correctOptionIndexes : []
      );
      const normalizeOption = (value) => String(value ?? '').normalize('NFC').replace(/\s+/gu, ' ').trim();
      const correctTexts = new Set(
        (Array.isArray(result.correctOptions) ? result.correctOptions : []).map(normalizeOption)
      );
      const answerFieldset = content.querySelector('.answer-list');
      let highlightedCount = 0;
      if (answerFieldset) {
        answerFieldset.querySelectorAll('.answer-option').forEach((answerLabel, index) => {
          const answerInput = answerLabel.querySelector('input');
          if (!answerInput) return;
          const isCorrect = correctIndexes.has(index) || correctTexts.has(normalizeOption(answerInput.value));
          if (!isCorrect) return;

          highlightedCount += 1;
          answerLabel.classList.add('is-correct');
          answerLabel.dataset.correct = 'true';

          if (!answerLabel.querySelector('.correct-answer-badge')) {
            const badge = document.createElement('span');
            badge.className = 'correct-answer-badge';
            badge.textContent = 'Richtige Antwort';
            answerLabel.append(badge);
          }
        });
      }

      if (answerFieldset && highlightedCount === 0) {
        showNotice('Der Lösungstext wurde geladen, aber es wurden keine richtigen Antworten zur Markierung übermittelt. Bitte prüfe quiz-data.js.', 'error');
      }
    } catch (error) {
      showNotice(error.message, 'error');
    } finally {
      solutionButton.disabled = false;
    }
  });
  actions.append(solutionButton);
  content.append(actions);
}

function displayData(data, isPreview = false) {
  if (data.state === 'upcoming') {
    delete document.body.dataset.category;
    showMessage('Bald geht es los!', `Das Adventsquiz startet am ${dateTitle(data.startDate)}. Ab dann erscheint hier jeden Tag eine neue Frage.`);
  } else if (data.state === 'finished') {
    delete document.body.dataset.category;
    showMessage('Das Adventsquiz ist beendet', 'Vielen Dank fürs Mitmachen!');
  } else if (data.state === 'question-missing') {
    document.body.dataset.category = String(data.question.category.id);
    categoryLabel.textContent = isPreview ? `Vorschau · ${data.question.category.name}` : data.question.category.name;
    dayTitle.textContent = dateTitle(data.question.date);
    const missing = document.createElement('p');
    missing.className = 'helper';
    missing.textContent = 'Der Wortlaut dieser Frage fehlt noch. Bitte trage ihn in quiz-data.js bei Frage 24 nach.';
    content.replaceChildren(missing);
  } else if (data.state === 'missing-question') {
    delete document.body.dataset.category;
    showMessage('Frage nicht gefunden', 'Bitte prüfe die Datumszuordnung in quiz-data.js.');
  } else {
    renderQuestion(data, isPreview);
  }
}

async function loadLiveQuestion() {
  const response = await fetch('/api/today');
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Das Quiz konnte nicht geladen werden.');
  previewAvailable = Boolean(data.previewAvailable);
  updatePreviewControls();
  displayData(data, false);
}

async function loadPreviewDay(day) {
  previewDay = Math.min(24, Math.max(1, Number(day) || 1));
  previewMode = true;
  updatePreviewControls();
  try {
    const response = await fetch(`/api/today?preview=1&day=${previewDay}`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Die Vorschau konnte nicht geladen werden.');
    displayData(data, true);
  } catch (error) {
    showMessage('Vorschau gerade nicht erreichbar', error.message);
  }
}

previewStartButton.addEventListener('click', () => loadPreviewDay(1));
previewDaySelect.addEventListener('change', () => loadPreviewDay(previewDaySelect.value));
previewPreviousButton.addEventListener('click', () => loadPreviewDay(previewDay - 1));
previewNextButton.addEventListener('click', () => loadPreviewDay(previewDay + 1));
previewExitButton.addEventListener('click', async () => {
  previewMode = false;
  delete document.body.dataset.category;
  updatePreviewControls();
  try {
    await loadLiveQuestion();
  } catch (error) {
    showMessage('Quiz gerade nicht erreichbar', error.message);
  }
});

async function init() {
  try {
    await loadLiveQuestion();
  } catch (error) {
    showMessage('Quiz gerade nicht erreichbar', error.message);
  }
}

init();
