// Reads local official store observations only. No database or network access.
import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { VersionIndex, StoreVersion } from '../src/lib/directory/version-index.ts';

const [root] = process.argv.slice(2);
assert.match(root ?? '', /^\.data\/refresh-\d{4}-\d{2}-\d{2}$/);
const day = root.slice(-10);
async function json<T>(name: string): Promise<T> {
  return JSON.parse(await readFile(join(root, name + '.json'), 'utf8'));
}
const existing = await json<{ id: string }[]>('metadata');
const added = await json<{ id: string }[]>('new-package');
const { publicRows, checks } = await json<{
  publicRows: { visible: number }[];
  checks: { severity: string; count: number }[];
}>('checks/new-final');
assert(!checks.some((c) => c.severity === 'error' && c.count > 0));
const ids = new Set([...existing, ...added].map((row) => row.id));
assert.equal(ids.size, existing.length + added.length);
assert.equal(ids.size, publicRows[0].visible);
type Page = {
  appStoreId: string;
  observedAt: string;
  status: number;
  url: string;
  versions: { version: string; releasedAt: string; text: string }[];
};
const apps: VersionIndex = {};
const krDay = (date: string) =>
  new Date(Date.parse(date) + 9 * 3600_000).toISOString().slice(0, 10);
for (const name of ['baseline-pages.jsonl', 'new-pages.jsonl']) {
  const lines = (await readFile(join(root, name), 'utf8')).trim().split(/\r?\n/);
  for (const line of lines) {
    const row: Page = JSON.parse(line);
    const id = row.appStoreId;
    if (!ids.has(id)) continue;
    assert.match(id, /^[1-9]\d+$/);
    assert(!apps[id]);
    assert.equal(row.url, 'https://apps.apple.com/kr/app/id' + id);
    assert.equal(row.status, 200);
    assert.equal(krDay(row.observedAt), day);
    assert(Array.isArray(row.versions));
    const releases: StoreVersion[] = row.versions.map((v) => {
      assert(v.version.trim() && v.version.length <= 100 && typeof v.text === 'string');
      assert(Date.parse(v.releasedAt) <= Date.parse(row.observedAt));
      const entry: StoreVersion = [v.version, krDay(v.releasedAt)];
      // Literal device name in this note. Never used to infer a support status.
      if (/(?:iPhone|아이폰)\s*(?:Duo\b|듀오)/iu.test(v.text)) entry.push(1);
      return entry;
    });
    apps[id] = {
      observed: krDay(row.observedAt),
      releases: releases.sort((a, b) => b[1].localeCompare(a[1])),
    };
  }
}
assert.equal(Object.keys(apps).length, ids.size);
await writeFile(
  'src/data/version-index.json',
  '{\n' +
    Object.entries(apps)
      .map(([id, value]) => '  ' + JSON.stringify(id) + ': ' + JSON.stringify(value))
      .join(',\n') +
    '\n}\n',
);
console.log(
  'Public entries',
  ids.size,
  'Version records',
  Object.values(apps).reduce((n, a) => n + a.releases.length, 0),
);
