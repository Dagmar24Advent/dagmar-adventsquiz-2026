'use strict';

const root = document.getElementById('statistics');
const summary = document.getElementById('summary');

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function render(data) {
  summary.textContent = `Gespeicherte Antworten insgesamt: ${data.totalResponses}`;
  root.replaceChildren();
  data.statistics.forEach((question) => {
    const section = element('section', 'stat-question');
    section.style.padding = '18px 0';
    section.style.borderTop = '1px solid #dedbd5';
    const heading = element('h2', '', `${new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(`${question.date}T00:00:00Z`))} · Frage ${question.id}`);
    heading.style.fontSize = '1.15rem';
    const text = element('p', 'helper', question.text);
    const count = element('p', '', `Antworten: ${question.responseCount}`);
    count.style.fontWeight = '600';
    section.append(heading, text, count);
    if (question.options.length) {
      const list = element('ul', 'stat-list');
      question.options.forEach((option) => list.append(element('li', '', `${option.label}: ${option.count}`)));
      section.append(list);
    } else {
      section.append(element('p', 'helper', 'Antwortmöglichkeiten wurden noch nicht ergänzt.'));
    }
    root.append(section);
  });
}

async function load() {
  root.replaceChildren(element('p', 'helper', 'Statistik wird geladen …'));
  try {
    const response = await fetch('/api/admin/stats', { cache: 'no-store' });
    if (response.status === 401) {
      window.location.href = '/admin/login';
      return;
    }
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Statistik konnte nicht geladen werden.');
    render(data);
  } catch (error) {
    root.replaceChildren(element('p', 'notice', error.message));
  }
}

document.getElementById('reload').addEventListener('click', load);
load();
