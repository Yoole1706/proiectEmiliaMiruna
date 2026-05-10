'use strict';

const express = require('express');
const cors = require('cors');
const path = require('path');
const { parseName, sortNames, formatOutput } = require('./src/nameUtils');
const { saveToFile, listSavedFiles, readSavedFile } = require('./src/fileManager');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/sort', (req, res) => {
  const { names } = req.body;

  if (!Array.isArray(names) || names.length === 0) {
    return res.status(400).json({ error: 'Trimiteți un array nevid "names".' });
  }

  try {
    names.forEach(n => parseName(n));
    const sorted = sortNames(names);
    const content = formatOutput(names, sorted);
    return res.json({ sorted, content, count: names.length });
  } catch (err) {
    return res.status(422).json({ error: err.message });
  }
});

app.post('/api/save', (req, res) => {
  const { content } = req.body;

  if (!content || typeof content !== 'string') {
    return res.status(400).json({ error: 'Câmpul "content" lipsește sau nu este text.' });
  }

  try {
    const result = saveToFile(content);
    return res.json({ message: 'Fișier salvat cu succes.', filename: result.filename });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

app.get('/api/files', (_req, res) => {
  try {
    const files = listSavedFiles();
    return res.json({ files });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

app.get('/api/files/:name', (req, res) => {
  try {
    const content = readSavedFile(req.params.name);
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    return res.send(content);
  } catch (err) {
    return res.status(404).json({ error: err.message });
  }
});

if (require.main === module) {
  app.listen(PORT, () => console.log(`Server pornit pe http://localhost:${PORT}`));
}

module.exports = app;
