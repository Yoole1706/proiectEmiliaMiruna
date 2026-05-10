'use strict';

const NAME_PART_REGEX = /^[\p{L}]+(?:[\p{L}' -]*[\p{L}])?$/u;

function validateNamePart(part, label) {
  if (!NAME_PART_REGEX.test(part)) {
    throw new Error(
      `${label} conține caractere nepermise. Sunt acceptate doar litere, spații, cratimă și apostrof.`
    );
  }
}

function parseName(raw) {
  if (typeof raw !== 'string') throw new TypeError('Numele trebuie să fie un șir de caractere.');
  const trimmed = raw.trim();
  if (!trimmed) throw new Error('Numele nu poate fi gol.');

  const parts = trimmed.split(',');
  if (parts.length !== 2 || !parts[0].trim() || !parts[1].trim()) {
    throw new Error(`Format invalid: "${trimmed}". Folosiți formatul "Nume, Prenume".`);
  }

  const last = parts[0].trim();
  const first = parts[1].trim();

  validateNamePart(last, 'Numele de familie');
  validateNamePart(first, 'Prenumele');

  return { last, first };
}

function sortNames(names) {
  if (!Array.isArray(names)) throw new TypeError('Argumentul trebuie să fie un array.');

  return [...names].sort((a, b) => {
    const pa = parseName(a);
    const pb = parseName(b);

    const lastCmp = pa.last.localeCompare(pb.last, 'ro', { sensitivity: 'base' });
    if (lastCmp !== 0) return lastCmp;
    return pa.first.localeCompare(pb.first, 'ro', { sensitivity: 'base' });
  });
}

function formatOutput(names, sorted) {
  if (!Array.isArray(names) || !Array.isArray(sorted)) {
    throw new TypeError('Argumentele trebuie să fie array-uri.');
  }
  const separator = '_ '.repeat(11).trim();
  const lines = [
    `Lista contine ${names.length} nume`,
    separator,
    ...sorted,
  ];
  return lines.join('\n');
}

module.exports = { parseName, sortNames, formatOutput };
