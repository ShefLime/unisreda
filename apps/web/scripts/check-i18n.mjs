import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const sourceRoot = fileURLToPath(new URL('../src', import.meta.url));
const localeRoot = path.join(sourceRoot, 'shared/project/i18n/locales');
const locales = await readdir(localeRoot, { withFileTypes: true });
const dictionaries = new Map();

const flatten = (value, prefix = '') =>
  Object.entries(value).flatMap(([key, entry]) => {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    assert(entry !== null, `Null translation: ${fullKey}`);
    if (typeof entry === 'object') return flatten(entry, fullKey);
    assert.equal(typeof entry, 'string', `Non-string translation: ${fullKey}`);
    assert(entry.trim(), `Empty translation: ${fullKey}`);
    return [fullKey];
  });

for (const locale of locales.filter((entry) => entry.isDirectory())) {
  const keys = [];
  for (const filename of await readdir(path.join(localeRoot, locale.name))) {
    if (!filename.endsWith('.json')) continue;
    const data = JSON.parse(await readFile(path.join(localeRoot, locale.name, filename), 'utf8'));
    keys.push(...flatten(data, filename.slice(0, -5)));
  }
  dictionaries.set(locale.name, keys.sort());
}
assert(dictionaries.has('ru') && dictionaries.has('en'), 'Both ru and en are required');
for (const [locale, keys] of dictionaries) {
  assert.deepEqual(keys, dictionaries.get('ru'), `Translation keys differ: ${locale}`);
}

const inspectDirectory = async (directory) => {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const filename = path.join(directory, entry.name);
    if (filename.startsWith(localeRoot)) continue;
    if (entry.isDirectory()) await inspectDirectory(filename);
    else if (/\.[jt]sx?$/u.test(filename)) {
      const source = await readFile(filename, 'utf8');
      assert(!/[А-Яа-яЁё]/u.test(source), `Keep Russian text in dictionaries: ${filename}`);
    }
  }
};
await inspectDirectory(sourceRoot);
console.log(`i18n: ${dictionaries.size} locales, matching non-empty translation keys`);
