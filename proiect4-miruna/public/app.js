'use strict';

const API_BASE = window.location.origin;

const state = {
  names: [],
  sorted: [],
  formattedText: '',
};

const nameInput = document.getElementById('name-input');
const addForm = document.getElementById('add-form');
const inputError = document.getElementById('input-error');
const nameListEl = document.getElementById('name-list');
const countBadge = document.getElementById('count-badge');
const clearBtn = document.getElementById('clear-btn');
const loadDefaultBtn = document.getElementById('load-defaults-btn');
const sortBtn = document.getElementById('sort-btn');
const outputPreview = document.getElementById('output-preview');
const saveBtn = document.getElementById('save-btn');
const downloadBtn = document.getElementById('download-btn');
const saveMsg = document.getElementById('save-msg');
const filesList = document.getElementById('files-list');
const refreshFilesBtn = document.getElementById('refresh-files-btn');

const tabSingleBtn = document.getElementById('tab-single-btn');
const tabBulkBtn = document.getElementById('tab-bulk-btn');
const tabSinglePanel = document.getElementById('tab-single');
const tabBulkPanel = document.getElementById('tab-bulk');
const bulkInput = document.getElementById('bulk-input');
const bulkAddBtn = document.getElementById('bulk-add-btn');
const bulkStatus = document.getElementById('bulk-status');
const bulkError = document.getElementById('bulk-error');

const DEFAULT_NAMES = [
  'Ling, Mai',
  'Johnson, Jim',
  'Zarnecki, Sabrina',
  'Jones, Chris',
  'Jones, Aaron',
  'Swift, Geoffrey',
  'Xiong, Fong',
];

const NAME_PART_REGEX = /^[\p{L}]+(?:[\p{L}' -]*[\p{L}])?$/u;

function parseName(raw) {
  const parts = raw.split(',');
  return { last: parts[0].trim(), first: (parts[1] || '').trim() };
}

function sortNames(names) {
  return [...names].sort((a, b) => {
    const pa = parseName(a);
    const pb = parseName(b);
    const cmp = pa.last.localeCompare(pb.last, 'ro', { sensitivity: 'base' });
    return cmp !== 0 ? cmp : pa.first.localeCompare(pb.first, 'ro', { sensitivity: 'base' });
  });
}

function formatOutput(names, sorted) {
  const sep = '_ '.repeat(11).trim();
  return [`Lista contine ${names.length} nume`, sep, ...sorted].join('\n');
}

function validateNameFormat(raw) {
  const parts = raw.trim().split(',');
  if (parts.length !== 2 || !parts[0].trim() || !parts[1].trim()) {
    return 'Formatul trebuie să fie "Nume, Prenume" (ex. Jones, Chris).';
  }

  const last = parts[0].trim();
  const first = parts[1].trim();

  if (!NAME_PART_REGEX.test(last)) {
    return 'Numele de familie poate conține doar litere, spații, cratimă și apostrof.';
  }

  if (!NAME_PART_REGEX.test(first)) {
    return 'Prenumele poate conține doar litere, spații, cratimă și apostrof.';
  }

  return null;
}

function renderNameList() {
  nameListEl.innerHTML = '';
  state.names.forEach((name, idx) => {
    const li = document.createElement('li');
    const txt = document.createTextNode(name);
    const btn = document.createElement('button');
    btn.className = 'remove-btn';
    btn.textContent = '×';
    btn.setAttribute('aria-label', `Elimină ${name}`);
    btn.addEventListener('click', () => removeName(idx));
    li.appendChild(txt);
    li.appendChild(btn);
    nameListEl.appendChild(li);
  });
  countBadge.textContent = state.names.length;
  sortBtn.disabled = state.names.length === 0;
}

function renderFilesList(files) {
  filesList.innerHTML = '';
  if (!files.length) {
    filesList.innerHTML = '<li class="empty-state">Nu există fișiere salvate încă.</li>';
    return;
  }
  files.forEach(({ filename }) => {
    const li = document.createElement('li');
    const span = document.createElement('span');
    span.className = 'file-name';
    span.textContent = filename;
    const btn = document.createElement('button');
    btn.className = 'view-btn';
    btn.textContent = 'Vizualizează';
    btn.addEventListener('click', () => viewFile(filename));
    li.appendChild(span);
    li.appendChild(btn);
    filesList.appendChild(li);
  });
}

function addName(raw) {
  const trimmed = raw.trim();
  const error = validateNameFormat(trimmed);
  if (error) { showError(error); return; }
  if (state.names.includes(trimmed)) { showError('Numele există deja în listă.'); return; }

  clearError();
  state.names.push(trimmed);
  renderNameList();
  resetOutput();
}

function removeName(idx) {
  state.names.splice(idx, 1);
  renderNameList();
  resetOutput();
}

function clearAll() {
  state.names = [];
  renderNameList();
  resetOutput();
}

function loadDefaults() {
  state.names = [...DEFAULT_NAMES];
  renderNameList();
  resetOutput();
  clearError();
}

function resetOutput() {
  state.sorted = [];
  state.formattedText = '';
  outputPreview.textContent = 'Apasă „Sortează" pentru a vedea rezultatul.';
  saveBtn.disabled = true;
  downloadBtn.disabled = true;
  saveMsg.textContent = '';
}

async function handleSort() {
  if (!state.names.length) return;
  clearError();
  sortBtn.disabled = true;
  sortBtn.textContent = 'Se sortează…';

  try {
    const res = await fetch(`${API_BASE}/api/sort`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ names: state.names }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Eroare server.');

    state.sorted = data.sorted;
    state.formattedText = data.content;
  } catch (err) {
    if (!(err instanceof TypeError)) {
      showError(err.message || 'Lista conține date invalide.');
      return;
    }

    state.sorted = sortNames(state.names);
    state.formattedText = formatOutput(state.names, state.sorted);
  } finally {
    sortBtn.disabled = false;
    sortBtn.textContent = 'Sortează';
  }

  outputPreview.textContent = state.formattedText;
  saveBtn.disabled = false;
  downloadBtn.disabled = false;
}

async function handleSave() {
  if (!state.formattedText) return;
  saveBtn.disabled = true;
  saveMsg.textContent = '';

  try {
    const res = await fetch(`${API_BASE}/api/save`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: state.formattedText }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Eroare la salvare.');

    saveMsg.textContent = `✓ Salvat: ${data.filename}`;
    await loadFiles();
  } catch (err) {
    saveMsg.style.color = 'var(--clr-danger)';
    saveMsg.textContent = `Eroare: ${err.message}`;
  } finally {
    saveBtn.disabled = false;
  }
}

function handleDownload() {
  if (!state.formattedText) return;
  const blob = new Blob([state.formattedText], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `sorted_names_${Date.now()}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

async function viewFile(filename) {
  try {
    const res = await fetch(`${API_BASE}/api/files/${encodeURIComponent(filename)}`);
    if (!res.ok) throw new Error('Fișier negăsit.');
    const text = await res.text();
    outputPreview.textContent = text;
    saveBtn.disabled = true;
    downloadBtn.disabled = false;
    state.formattedText = text;
  } catch (err) {
    alert(`Eroare: ${err.message}`);
  }
}

async function loadFiles() {
  try {
    const res = await fetch(`${API_BASE}/api/files`);
    const data = await res.json();
    renderFilesList(data.files || []);
  } catch {
    renderFilesList([]);
  }
}

function switchTab(tab) {
  const isSingle = tab === 'single';
  tabSingleBtn.classList.toggle('active', isSingle);
  tabBulkBtn.classList.toggle('active', !isSingle);
  tabSingleBtn.setAttribute('aria-selected', isSingle);
  tabBulkBtn.setAttribute('aria-selected', !isSingle);
  tabSinglePanel.hidden = !isSingle;
  tabBulkPanel.hidden = isSingle;
}

function handleBulkAdd() {
  bulkError.textContent = '';
  bulkStatus.textContent = '';

  const lines = bulkInput.value
    .split(/\r?\n|\r/)
    .map(l => l.trim())
    .filter(l => l.length > 0);

  if (!lines.length) {
    bulkError.textContent = 'Textarea este goală.';
    return;
  }

  const invalid = [];
  const added = [];

  lines.forEach(line => {
    const err = validateNameFormat(line);
    if (err) { invalid.push(line); return; }
    if (!state.names.includes(line)) {
      state.names.push(line);
      added.push(line);
    }
  });

  renderNameList();
  resetOutput();

  if (invalid.length) {
    bulkError.textContent =
      `Linii ignorate (format invalid): ${invalid.map(n => `"${n}"`).join(', ')}`;
  }
  if (added.length) {
    bulkStatus.textContent = `${added.length} nume adăugate.`;
    bulkInput.value = '';
  } else if (!invalid.length) {
    bulkStatus.textContent = 'Toate numele există deja în listă.';
  }
}

function showError(msg) { inputError.textContent = msg; }
function clearError() { inputError.textContent = ''; }

addForm.addEventListener('submit', e => {
  e.preventDefault();
  addName(nameInput.value);
  nameInput.value = '';
  nameInput.focus();
});

clearBtn.addEventListener('click', clearAll);
loadDefaultBtn.addEventListener('click', loadDefaults);
sortBtn.addEventListener('click', handleSort);
saveBtn.addEventListener('click', handleSave);
downloadBtn.addEventListener('click', handleDownload);
refreshFilesBtn.addEventListener('click', loadFiles);

tabSingleBtn.addEventListener('click', () => switchTab('single'));
tabBulkBtn.addEventListener('click', () => switchTab('bulk'));
bulkAddBtn.addEventListener('click', handleBulkAdd);

bulkInput.addEventListener('keydown', e => {
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) handleBulkAdd();
});

(function init() {
  renderNameList();
  loadFiles();
})();
