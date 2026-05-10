'use strict';

const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = path.join(__dirname, '..', 'output');

function ensureOutputDir() {
  if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

function saveToFile(content) {
  ensureOutputDir();
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const filename = `sorted_names_${timestamp}.txt`;
  const filepath = path.join(OUTPUT_DIR, filename);
  fs.writeFileSync(filepath, content, 'utf8');
  return { filename, filepath };
}

function listSavedFiles() {
  ensureOutputDir();
  return fs
    .readdirSync(OUTPUT_DIR)
    .filter(f => f.endsWith('.txt'))
    .map(f => ({ filename: f, createdAt: fs.statSync(path.join(OUTPUT_DIR, f)).birthtime }))
    .sort((a, b) => b.createdAt - a.createdAt);
}

function readSavedFile(filename) {
  const safe = path.basename(filename);
  const filepath = path.join(OUTPUT_DIR, safe);
  if (!fs.existsSync(filepath)) throw new Error(`Fișierul "${safe}" nu există.`);
  return fs.readFileSync(filepath, 'utf8');
}

module.exports = { saveToFile, listSavedFiles, readSavedFile };
