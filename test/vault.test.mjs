import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { basename, dirname, extname, join, normalize } from 'node:path';
import test from 'node:test';
import { RUBRIC_V3_GROUPS } from '../contracts/report-contract.mjs';

const vault = 'AEO Scoring Vault';
const read = file => readFileSync(file, 'utf8');
const inventory = JSON.parse(read('evals/changes/aeo-vault-second-brain/source-inventory.json'));
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' });
const notes = readdirSync(vault, { recursive: true })
  .filter(file => extname(file) === '.md')
  .sort();
const entryPoints = ['README.md', 'AGENTS.md', 'contracts/v1/README.md', 'evals/PROCESS.md'];

function markdownLines(document) {
  let fence = null;
  return document.split('\n').filter(line => {
    const marker = line.match(/^ {0,3}(`{3,}|~{3,})/)?.[1];
    if (!marker) return !fence;
    if (!fence) fence = marker;
    else if (marker[0] === fence[0] && marker.length >= fence.length) fence = null;
    return false;
  });
}

function headings(document, level = '#+') {
  const pattern = new RegExp(`^${level} (.+)$`);
  return markdownLines(document).map(line => line.match(pattern)?.[1]).filter(Boolean);
}

function headingSlug(title) {
  return title.toLowerCase().replace(/[^\p{L}\p{N}_ -]/gu, '').replace(/ /g, '-');
}

test('maps the frozen source headings and retains the canonical Markdown inventory', () => {
  const sourceFiles = git('ls-tree', '-r', '--name-only', '-z', inventory.base)
    .split('\0').filter(file => file.endsWith('.md'));
  const docs = sourceFiles.filter(file => file.startsWith('docs/'));
  const external = sourceFiles.filter(file => !file.startsWith('docs/') && !file.startsWith(vault + '/'));
  assert.deepEqual(inventory.migrated.map(item => item.source).sort(), docs.sort());
  assert.deepEqual(inventory.retained.map(item => item.source).sort(), external.sort());
  assert.equal(existsSync('docs'), false);
  const destinations = new Set();
  for (const item of inventory.migrated) {
    const original = git('show', `${inventory.base}:${item.source}`);
    const parent = read(item.note);
    assert.deepEqual(item.sections.map(section => section.heading), headings(original, '##'), item.source);
    assert.ok(parent.includes(inventory.base), item.note);
    for (const section of item.sections) {
      const childLink = section.note.slice(vault.length + 1, -3);
      assert.ok(parent.includes(`[[${childLink}|`), `${item.note} → ${childLink}`);
      assert.ok(headings(read(section.note), '#')[0]?.startsWith(section.heading + ' —'), section.note);
    }
    for (const target of [item.note, ...item.sections.map(section => section.note)]) {
      assert.ok(!destinations.has(target), `Duplicate migration destination: ${target}`);
      destinations.add(target);
    }
  }
  for (const item of inventory.retained) assert.ok(item.reason && existsSync(item.source), item.source);
  assert.equal(inventory.drafts.length, 2);
  for (const draft of inventory.drafts) {
    assert.match(draft.sha256, /^[0-9a-f]{64}$/);
    assert.ok(draft.decision && existsSync(draft.note), draft.note);
  }
});

test('resolves Obsidian and repository links from the vault and active entry points', () => {
  const failures = [];
  const notePaths = new Set(notes.map(file => file.slice(0, -3)));
  const noteBasenames = new Map();
  for (const file of notePaths) {
    const name = basename(file);
    noteBasenames.set(name, [...(noteBasenames.get(name) ?? []), file]);
  }
  for (const file of [...entryPoints, ...notes.map(note => join(vault, note))]) {
    const lines = markdownLines(read(file));
    for (const line of lines) {
      const wikiTargets = line.matchAll(/\[\[([^\]\n|\\#]+)(?:#([^\]\\|]+))?(?:(?:\\?\|)[^\]]+)?\]\]/g);
      for (const [, target, heading] of wikiTargets) {
        const matches = notePaths.has(target) ? [target] : noteBasenames.get(target) ?? [];
        if (matches.length !== 1 || (heading && !headings(read(join(vault, matches[0] + '.md'))).includes(heading))) {
          failures.push(`${file} → [[${target}${heading ? '#' + heading : ''}]]`);
        }
      }
      const links = [
        ...line.matchAll(/\]\(<?([^\s()<>]+)>?(?=[\s)])/g),
        ...line.matchAll(/^ {0,3}\[[^\]]+\]: +<?([^\s()<>]+)>?/g),
      ];
      for (const [, target] of links) {
        if (/^[a-z][a-z\d+.-]*:/i.test(target)) continue;
        const [path, fragment] = target.split('#', 2).map(decodeURIComponent);
        const resolved = path ? normalize(join(dirname(file), path)) : file;
        if (!existsSync(resolved)) failures.push(`${file} → ${target}`);
        else if (fragment && extname(resolved) === '.md') {
          const anchors = headings(read(resolved)).map(headingSlug);
          if (!anchors.includes(fragment)) failures.push(`${file} → ${target}`);
        }
      }
    }
  }
  assert.deepEqual(failures, []);
});

test('matches each current rubric check to its linked catalog and regression evidence', () => {
  const overview = read(join(vault, '01 Specification', 'AEO Scoring Rubric - 24 Checks.md'));
  const catalog = JSON.parse(read('contracts/catalog.v3.json'));
  const groupNotes = notes.filter(file => /^01 Specification\/Rubric v3\/[^/]+\.md$/.test(file));
  const currentRows = RUBRIC_V3_GROUPS.flatMap(group => group.rows.map(([id]) => id));
  assert.equal(groupNotes.length, 7);
  assert.equal(currentRows.length, 24);
  const mapped = new Set();
  for (const file of groupNotes) {
    const group = file.slice(0, -3);
    assert.ok(overview.includes(`[[${group}|`), file);
    const groupBody = read(join(vault, file));
    for (const check of notes.filter(note => note.startsWith(group + '/'))) {
      const id = basename(check, '.md');
      const body = read(join(vault, check));
      assert.ok(!mapped.has(id), id);
      mapped.add(id);
      assert.ok(groupBody.includes(`[[${check.slice(0, -3)}|`), check);
      assert.ok(body.includes(`# ${catalog[id].name}\n\n${catalog[id].description}`), id);
      assert.ok(body.includes(`Check ID \`${id}\`.`), id);
    }
  }
  assert.deepEqual([...mapped].sort(), currentRows.sort());
  assert.ok(overview.includes('test/report-contract.test.mjs'));
  assert.ok(overview.includes('backend/revised-rubric.test.mjs'));
});

test('finds imported PRs and explicit GitHub coverage gaps from the snapshot', () => {
  const snapshot = read(join(vault, '06 GitHub', 'GitHub Snapshot.md'));
  const index = read(join(vault, '06 GitHub', 'Pull Request Index.md'));
  const prNotes = notes.filter(file => /^06 GitHub\/Pull Requests\/PR \d+\.md$/.test(file));
  assert.ok(prNotes.length > 0);
  assert.ok(snapshot.includes(`${prNotes.length} total`));
  assert.match(snapshot, /Project boards \| Unavailable/);
  assert.match(snapshot, /Discussions \| Disabled/);
  for (const file of prNotes) assert.ok(index.includes(encodeURI(file.replace('06 GitHub/', ''))), file);
});
