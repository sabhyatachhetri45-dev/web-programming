// Week 14 Part 2 · the coursework page.
// GitHub Pages can't start Node, so the page imports the server's own routes.js and
// grade-utils.js and runs them here. Nothing on the page re-implements the server.

import { route } from './server/routes.js';
import { gradeStudents, isValidScore } from './server/grade-utils.js';

const STATUS_TEXT = { 200: 'OK', 404: 'Not Found', 405: 'Method Not Allowed', 500: 'Internal Server Error' };

// The browser stands in for fs: same file, fetched instead of read from disk.
async function readData() {
  const response = await fetch('server/students.json');
  if (!response.ok) throw new Error(`students.json answered ${response.status}`);
  return response.json();
}

/* ---------- 01 · the vending machine ---------- */

const receipt = document.getElementById('receipt');
const led = document.getElementById('led');
const drop = document.getElementById('drop');
const keypad = document.getElementById('keypad');

async function vend(method, path, flavour) {
  const reply = await route(method, path, { readData });
  const ok = reply.status < 400;

  led.textContent = `${method} ${path} → ${reply.status}`;
  led.dataset.state = ok ? 'ok' : 'sold-out';

  // Restarting the animation needs a reflow between removing and re-adding the class.
  drop.dataset.flavour = ok ? flavour : 'empty';
  drop.classList.remove('drop--fall');
  void drop.offsetWidth;
  drop.classList.add('drop--fall');

  printReceipt(method, path, reply);
}

function printReceipt(method, path, reply) {
  const ok = reply.status < 400;
  const statusLine = `HTTP/1.1 ${reply.status} ${STATUS_TEXT[reply.status] ?? ''}`.trim();

  receipt.replaceChildren(
    el('p', 'receipt__shop', 'NODE VEND · localhost:3000'),
    el('p', 'receipt__request', `${method} ${path}`),
    el('p', `receipt__status receipt__status--${ok ? 'ok' : 'bad'}`, statusLine),
    el('p', 'receipt__header', `Content-Type: ${reply.type}`),
    el('pre', 'receipt__body', reply.body),
    el('p', 'receipt__stamp', stampFor(reply.status)),
  );
  receipt.classList.remove('receipt--print');
  void receipt.offsetWidth;
  receipt.classList.add('receipt--print');
}

function stampFor(status) {
  if (status === 404) return 'sold out · no such route';
  if (status === 405) return 'GET only, please';
  if (status >= 500) return 'machine jammed';
  return 'thank you!';
}

document.querySelectorAll('.product').forEach((button) => {
  button.addEventListener('click', () => {
    keypad.elements.path.value = button.dataset.path;
    keypad.elements.method.value = 'GET';
    vend('GET', button.dataset.path, button.dataset.flavour);
  });
});

keypad.addEventListener('submit', (event) => {
  event.preventDefault();
  const raw = keypad.elements.path.value.trim();
  // Typing "time" should still mean "/time", like a browser address bar would.
  const path = raw.startsWith('/') ? raw : `/${raw}`;
  keypad.elements.path.value = path;
  const flavour = document.querySelector(`.product[data-path="${CSS.escape(path)}"]`)?.dataset.flavour ?? 'mint';
  vend(keypad.elements.method.value, path, flavour);
});

/* ---------- 02 · the grade calculator ---------- */

const rows = document.getElementById('score-rows');
const scoreError = document.getElementById('score-error');
const reportList = document.getElementById('report-list');
let sample = [];

function renderRows(students) {
  rows.replaceChildren(
    ...students.map((student, index) => {
      const tr = document.createElement('tr');
      const nameCell = document.createElement('th');
      nameCell.scope = 'row';
      nameCell.append(scoreInput('text', student.name, `Name of student ${index + 1}`, 'name'));
      tr.append(nameCell);
      student.scores.forEach((score, n) => {
        const td = document.createElement('td');
        td.append(scoreInput('number', score, `${student.name} score ${n + 1}`, 'score'));
        tr.append(td);
      });
      return tr;
    }),
  );
}

function scoreInput(type, value, label, role) {
  const input = document.createElement('input');
  input.type = type;
  input.value = value;
  input.dataset.role = role;
  input.setAttribute('aria-label', label);
  if (type === 'number') {
    input.min = '0';
    input.max = '100';
    input.inputMode = 'numeric';
  }
  return input;
}

// The table is the source of truth: read it back instead of keeping a second copy in sync.
function readTable() {
  return [...rows.rows].map((tr) => ({
    name: tr.querySelector('[data-role="name"]').value.trim() || 'Unnamed student',
    scores: [...tr.querySelectorAll('[data-role="score"]')].map((input) => input.valueAsNumber),
  }));
}

function updateReport() {
  const students = readTable();
  let firstBad = null;

  rows.querySelectorAll('[data-role="score"]').forEach((input) => {
    const bad = !isValidScore(input.valueAsNumber);
    input.setAttribute('aria-invalid', String(bad));
    if (bad) {
      input.setAttribute('aria-describedby', 'score-error');
      firstBad ??= input;
    } else {
      input.removeAttribute('aria-describedby');
    }
  });

  // Keep the last good report visible but faded, so a typo doesn't wipe the whole page.
  const report = document.getElementById('report');
  report.toggleAttribute('data-stale', Boolean(firstBad));
  document.getElementById('report-stale').hidden = !firstBad;

  if (firstBad) {
    scoreError.textContent = `${firstBad.getAttribute('aria-label')} must be a number from 0 to 100.`;
    return null;
  }
  scoreError.textContent = '';

  const grades = gradeStudents(students);
  const classAverage = grades.reduce((sum, g) => sum + g.average, 0) / grades.length;
  document.getElementById('stat-count').textContent = grades.length;
  document.getElementById('stat-average').textContent = classAverage.toFixed(1);
  document.getElementById('stat-passing').textContent = `${grades.filter((g) => g.grade !== 'F').length} of ${grades.length}`;

  reportList.replaceChildren(
    ...grades.map((g) => {
      const li = document.createElement('li');
      li.className = 'report__row';
      li.append(el('span', 'report__name', g.name), el('span', 'report__avg', g.average.toFixed(1)));
      const badge = el('span', `report__grade report__grade--${g.grade}`, g.grade);
      badge.setAttribute('aria-label', `grade ${g.grade}`);
      li.append(badge);
      return li;
    }),
  );
  return { students, grades };
}

function download(filename, value) {
  const url = URL.createObjectURL(new Blob([`${JSON.stringify(value, null, 2)}\n`], { type: 'application/json' }));
  const link = Object.assign(document.createElement('a'), { href: url, download: filename });
  link.click();
  URL.revokeObjectURL(url);
}

rows.addEventListener('input', updateReport);
document.getElementById('download-students').addEventListener('click', () => {
  const result = updateReport();
  if (result) download('students.json', result.students);
});
document.getElementById('download-grades').addEventListener('click', () => {
  const result = updateReport();
  if (result) download('grades.json', result.grades);
});
document.getElementById('reset-scores').addEventListener('click', () => {
  renderRows(sample);
  updateReport();
});

/* ---------- shared ---------- */

function el(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

// Show the real files instead of pasted copies, so the page can never drift from the code.
async function loadSources() {
  await Promise.all(
    [...document.querySelectorAll('[data-source]')].map(async (code) => {
      try {
        const response = await fetch(code.dataset.source);
        code.textContent = response.ok ? await response.text() : `Could not load ${code.dataset.source}`;
      } catch {
        code.textContent = `Could not load ${code.dataset.source}`;
      }
    }),
  );
}

async function start() {
  loadSources();
  try {
    sample = await readData();
    renderRows(sample);
    updateReport();
  } catch {
    scoreError.textContent = 'students.json could not be loaded. Serve this folder over http to try the calculator.';
  }
}

start();
