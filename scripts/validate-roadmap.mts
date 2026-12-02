// Checks the study roadmap (src/data/studies.ts + src/data/study-refs.ts) against the rules of the model.
//
//   npm run validate             offline checks (also runs before every `npm run build`)
//   npm run check-refs           the same, plus: every reference URL must answer HTTP 200
//   npm run lock-ids             the same as validate, then writes roadmap.lock.json
//
// Options: --data <folder>  read studies.ts and study-refs.ts from another folder (used to test this script)
//          --no-lock        ignore roadmap.lock.json
//
// Errors fail the run (exit code 1). Warnings are printed and do not fail it.
//
// The rules, in short (details in .claude/skills/portfolio-roadmap/references/data-model.md):
//  1. No project uses a module studied after it, or builds on a project that comes after it.
//  2. Every main (non-optional) module is used by at least one main project.
//  3. Every project's deliverables start with `baseline` and end with `publish`.
//  4. Diagrams: 4 to 9 nodes on a 4×4 grid (col and row 0..3), one node per cell,
//     arrows only to the right or up/down inside the same column.
//  5. Every translatable field has text in both languages.
//  6. Every topic has exactly one reference, and every reference belongs to a topic.
//  7. Ids saved with progress never disappear or change meaning (roadmap.lock.json).

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const LANGS = ['en', 'pt'] as const;
const GRID = 4; // columns and rows 0..3
const MIN_NODES = 4;
const MAX_NODES = 9;
const COSTS = ['free', 'small', 'paid'];
const NODE_KINDS = ['actor', 'tool', 'data', 'ext'];
const REF_KINDS = ['docs', 'article', 'video'];
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const flag = (name: string) => args.includes(name);
const opt = (name: string) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const dataDir = resolve(opt('--data') ?? resolve(root, 'src/data'));
const lockPath = resolve(root, 'roadmap.lock.json');

const errors: string[] = [];
const warnings: string[] = [];
const err = (rule: string, msg: string) => errors.push(`[${rule}] ${msg}`);
const warn = (rule: string, msg: string) => warnings.push(`[${rule}] ${msg}`);

type T = Record<string, string>;
const load = async (file: string) => import(pathToFileURL(resolve(dataDir, file)).href);
const studies = await load('studies.ts');
const refsMod = await load('study-refs.ts');
const { roadmap, projects, certs = [], skills = [] } = studies;
const refs: Record<string, { title: string; url: string; kind: string }> = refsMod.refs;

// ---------------------------------------------------------------------------
// 5. Both languages everywhere
// ---------------------------------------------------------------------------
const isT = (v: unknown): v is T =>
  !!v && typeof v === 'object' && !Array.isArray(v) && LANGS.some((l) => l in (v as object)) &&
  Object.keys(v as object).every((k) => (LANGS as readonly string[]).includes(k));
function walkT(v: unknown, path: string) {
  if (isT(v)) {
    for (const l of LANGS) {
      const s = v[l];
      if (typeof s !== 'string' || !s.trim()) err('i18n', `${path}: missing ${l.toUpperCase()} text`);
    }
    return;
  }
  if (Array.isArray(v)) v.forEach((x, i) => walkT(x, `${path}[${i}]`));
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walkT(x, `${path}.${k}`);
}
const needT = (v: unknown, path: string) => {
  if (!isT(v)) err('i18n', `${path}: expected a text in ${LANGS.join(' and ')} (t('…', '…'))`);
};

// ---------------------------------------------------------------------------
// Phases, modules, topics
// ---------------------------------------------------------------------------
type Mod = { id: string; title: T; desc: T; topics: { id: string; title: T }[]; optional?: boolean };
type Phase = { id: number; title: T; goal: T; modules: Mod[]; sre: T };
const phases: Phase[] = roadmap;
const moduleById = new Map<string, Mod & { phase: number; index: number }>();
const topicIds = new Set<string>();

if (!Array.isArray(phases) || !phases.length) err('structure', 'roadmap has no phases');
phases.forEach((p, pi) => {
  if (p.id !== pi) err('structure', `phase at position ${pi} has id ${p.id}: phase ids must be 0, 1, 2… in order`);
  needT(p.title, `phase ${p.id}.title`);
  needT(p.goal, `phase ${p.id}.goal`);
  needT(p.sre, `phase ${p.id}.sre (habit of the phase)`);
  if (!p.modules?.length) err('structure', `phase ${p.id} has no modules`);
  p.modules?.forEach((m, mi) => {
    if (!SLUG.test(m.id)) err('structure', `module "${m.id}": id must be a lowercase slug (e.g. f-css)`);
    if (moduleById.has(m.id)) err('structure', `module id "${m.id}" is used twice`);
    moduleById.set(m.id, { ...m, phase: p.id, index: mi });
    needT(m.title, `module ${m.id}.title`);
    needT(m.desc, `module ${m.id}.desc`);
    if (!m.topics?.length) err('structure', `module ${m.id} has no topics`);
    else if (m.topics.length < 3 || m.topics.length > 6)
      warn('structure', `module ${m.id} has ${m.topics.length} topics (3 to 6 reads best)`);
    m.topics?.forEach((tp, ti) => {
      const want = `${m.id}.${ti + 1}`;
      if (tp.id !== want) err('structure', `topic "${tp.id}" should be "${want}": topic ids are module id + position`);
      if (topicIds.has(tp.id)) err('structure', `topic id "${tp.id}" is used twice`);
      topicIds.add(tp.id);
      needT(tp.title, `topic ${tp.id}.title`);
    });
  });
});
const phaseOf = (mid: string) => moduleById.get(mid)?.phase ?? Infinity;

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------
type Node = { id: string; col: number; row: number; label: T; kind: string; hero?: boolean };
type Edge = { from: string; to: string; label?: T };
type Project = {
  id: string; phase: number; optional?: boolean; name: T; goal: T; done: T; pain: T; delivery: T; metric: T;
  learn: T[]; diagram: { nodes: Node[]; edges: Edge[] }; stack: string[]; cost: string; freePath: T;
  uses: string[]; buildsOn: string[]; deliverables: { id: string; title: T }[];
};
const list: Project[] = projects;
const projectIndex = new Map<string, number>();
list.forEach((p, i) => {
  if (projectIndex.has(p.id)) err('structure', `project id "${p.id}" is used twice`);
  projectIndex.set(p.id, i);
});

/** The module that carries the project in the tree: the last one it uses from its own phase. */
const anchorOf = (p: Project) => {
  const own = (p.uses ?? []).filter((u) => moduleById.get(u)?.phase === p.phase);
  return own.sort((a, b) => moduleById.get(a)!.index - moduleById.get(b)!.index).at(-1);
};
const order = (p: Project) => p.phase * 1000 + (moduleById.get(anchorOf(p) ?? '')?.index ?? 999);

list.forEach((p, i) => {
  const at = `project ${p.id}`;
  if (!SLUG.test(p.id)) err('structure', `${at}: id must be a lowercase slug`);
  if (!phases.some((ph) => ph.id === p.phase)) err('structure', `${at}: phase ${p.phase} does not exist`);
  for (const k of ['name', 'goal', 'done', 'pain', 'delivery', 'metric', 'freePath'] as const) needT(p[k], `${at}.${k}`);
  if (!p.learn?.length) err('structure', `${at}: learn[] is empty`);
  else if (p.learn.length < 2 || p.learn.length > 4) warn('structure', `${at}: ${p.learn.length} items in learn[] (2 to 4 reads best)`);
  p.learn?.forEach((x, k) => needT(x, `${at}.learn[${k}]`));
  if (!p.stack?.length) err('structure', `${at}: stack is empty`);
  if (!COSTS.includes(p.cost)) err('structure', `${at}: cost must be one of ${COSTS.join(', ')}`);

  // 1. Order: nothing from the future ------------------------------------------
  if (!p.uses?.length) err('order', `${at}: uses[] is empty`);
  for (const u of p.uses ?? []) {
    const m = moduleById.get(u);
    if (!m) { err('order', `${at}: uses unknown module "${u}"`); continue; }
    if (m.phase > p.phase) err('order', `${at} (phase ${p.phase}) uses ${u}, which is studied later (phase ${m.phase})`);
    if (m.optional && !p.optional) err('order', `${at} is a main project but uses the optional module ${u}`);
  }
  if (p.uses?.length && !anchorOf(p)) err('order', `${at}: uses no module from its own phase ${p.phase}, so it has no place in the tree`);
  for (const b of p.buildsOn ?? []) {
    const j = projectIndex.get(b);
    if (j === undefined) { err('order', `${at}: builds on unknown project "${b}"`); continue; }
    const q = list[j];
    if (j >= i) err('order', `${at} builds on ${b}, which comes after it in the list`);
    if (q.phase > p.phase || order(q) > order(p)) err('order', `${at} builds on ${b}, which sits later in the path`);
    if (q.optional && !p.optional) err('order', `${at} is a main project but builds on the optional project ${b}`);
  }
  if (i > 0 && order(list[i - 1]) > order(p))
    warn('order', `${at} is listed after ${list[i - 1].id} but sits earlier in the path: keep projects in path order`);

  // 3. Deliverables -------------------------------------------------------------
  const ds = p.deliverables ?? [];
  if (ds.length < 3) err('deliverables', `${at}: needs at least 3 deliverables (baseline, the work, publish)`);
  if (ds[0]?.id !== 'baseline') err('deliverables', `${at}: the first deliverable must be "baseline" (measure the pain before)`);
  if (ds.at(-1)?.id !== 'publish') err('deliverables', `${at}: the last deliverable must be "publish" (something public)`);
  const seen = new Set<string>();
  ds.forEach((d) => {
    if (!SLUG.test(d.id)) err('deliverables', `${at}: deliverable id "${d.id}" must be a lowercase slug`);
    if (seen.has(d.id)) err('deliverables', `${at}: deliverable id "${d.id}" is used twice`);
    seen.add(d.id);
    needT(d.title, `${at}.deliverables.${d.id}`);
  });

  // 4. Diagram --------------------------------------------------------------------
  const nodes = p.diagram?.nodes ?? [];
  const edges = p.diagram?.edges ?? [];
  if (nodes.length < MIN_NODES || nodes.length > MAX_NODES)
    err('diagram', `${at}: ${nodes.length} nodes (must be ${MIN_NODES} to ${MAX_NODES})`);
  const byId = new Map<string, Node>();
  const cells = new Map<string, string>();
  nodes.forEach((n) => {
    if (byId.has(n.id)) err('diagram', `${at}: node id "${n.id}" is used twice`);
    byId.set(n.id, n);
    if (!Number.isInteger(n.col) || n.col < 0 || n.col >= GRID || !Number.isInteger(n.row) || n.row < 0 || n.row >= GRID)
      err('diagram', `${at}: node ${n.id} at col ${n.col}, row ${n.row} is outside the grid (0..${GRID - 1})`);
    const cell = `${n.col},${n.row}`;
    if (cells.has(cell)) err('diagram', `${at}: nodes ${cells.get(cell)} and ${n.id} share the cell col ${n.col}, row ${n.row}`);
    cells.set(cell, n.id);
    if (!NODE_KINDS.includes(n.kind)) err('diagram', `${at}: node ${n.id} has kind "${n.kind}" (use ${NODE_KINDS.join(', ')})`);
    needT(n.label, `${at}.diagram.${n.id}.label`);
  });
  if (nodes.length && !nodes.some((n) => n.hero)) warn('diagram', `${at}: no node is marked hero (the deliverable itself)`);
  const linked = new Set<string>();
  edges.forEach((e) => {
    const a = byId.get(e.from);
    const b = byId.get(e.to);
    if (!a || !b) { err('diagram', `${at}: edge ${e.from} → ${e.to} points to a node that does not exist`); return; }
    linked.add(a.id).add(b.id);
    if (a === b) err('diagram', `${at}: edge ${e.from} → ${e.to} points to itself`);
    else if (b.col < a.col) err('diagram', `${at}: edge ${e.from} → ${e.to} points left (arrows go right, or up/down inside a column)`);
    else if (b.col === a.col && b.row === a.row) err('diagram', `${at}: edge ${e.from} → ${e.to} has no direction`);
    // a straight arrow must not run through another node
    const blocked = nodes.find((n) =>
      n !== a && n !== b &&
      ((a.col === b.col && n.col === a.col && n.row > Math.min(a.row, b.row) && n.row < Math.max(a.row, b.row)) ||
        (a.row === b.row && n.row === a.row && n.col > a.col && n.col < b.col)));
    if (blocked) err('diagram', `${at}: edge ${e.from} → ${e.to} runs through node ${blocked.id}`);
    if (e.label) needT(e.label, `${at}.diagram edge ${e.from}→${e.to}.label`);
  });
  nodes.forEach((n) => { if (!linked.has(n.id)) warn('diagram', `${at}: node ${n.id} has no arrow`); });
});

// 2. Every main module is practiced --------------------------------------------------
for (const [mid, m] of moduleById) {
  if (m.optional) continue;
  if (!list.some((p) => !p.optional && p.uses?.includes(mid))) err('coverage', `main module ${mid} is not used by any main project`);
}
for (const [mid, m] of moduleById) {
  if (m.optional && !list.some((p) => p.uses?.includes(mid))) warn('coverage', `optional module ${mid} is not used by any project`);
}

// ---------------------------------------------------------------------------
// Certifications and skills
// ---------------------------------------------------------------------------
const uniq = (items: { id: string }[], what: string) => {
  const s = new Set<string>();
  items.forEach((x) => { if (s.has(x.id)) err('structure', `${what} id "${x.id}" is used twice`); s.add(x.id); });
};
uniq(certs, 'cert');
certs.forEach((c: { id: string; name: string; issuer: string; covers: T }) => {
  if (!c.name?.trim() || !c.issuer?.trim()) err('structure', `cert ${c.id}: name and issuer are required`);
  needT(c.covers, `cert ${c.id}.covers`);
});
uniq(skills, 'skill');
skills.forEach((s: { id: string; name: T; start: number; target: number }) => {
  needT(s.name, `skill ${s.id}.name`);
  const ok = (n: number) => Number.isInteger(n) && n >= 0 && n <= 5;
  if (!ok(s.start) || !ok(s.target) || s.start > s.target) err('structure', `skill ${s.id}: start and target must be 0..5 and start ≤ target`);
});

walkT({ roadmap, projects, certs, skills }, 'studies');

// ---------------------------------------------------------------------------
// 6. One reference per topic
// ---------------------------------------------------------------------------
for (const id of topicIds) if (!refs[id]) err('refs', `topic ${id} has no reference in study-refs.ts`);
const urlSeen = new Map<string, string>();
for (const [id, r] of Object.entries(refs)) {
  if (!topicIds.has(id)) err('refs', `reference "${id}" does not belong to any topic (renamed or removed topic?)`);
  if (!r?.title?.trim()) err('refs', `reference ${id}: title is empty`);
  if (!REF_KINDS.includes(r?.kind)) err('refs', `reference ${id}: kind must be ${REF_KINDS.join(', ')}`);
  try {
    if (new URL(r.url).protocol !== 'https:') err('refs', `reference ${id}: URL must be https`);
  } catch {
    err('refs', `reference ${id}: "${r?.url}" is not a URL`);
  }
  if (urlSeen.has(r.url)) warn('refs', `references ${urlSeen.get(r.url)} and ${id} use the same URL`);
  urlSeen.set(r.url, id);
}

// ---------------------------------------------------------------------------
// Site copy: both languages have the same keys (only when checking this repo's data)
// ---------------------------------------------------------------------------
if (!opt('--data')) {
  const { content } = await import(pathToFileURL(resolve(root, 'src/i18n/content.ts')).href);
  const shape = (v: unknown, path: string, out: Map<string, string>) => {
    if (typeof v === 'function') { out.set(path, 'fn'); return; }
    if (Array.isArray(v)) { out.set(path, `array`); v.forEach((x, i) => shape(x, `${path}[${i}]`, out)); return; }
    if (v && typeof v === 'object') { for (const [k, x] of Object.entries(v)) shape(x, `${path}.${k}`, out); return; }
    out.set(path, typeof v);
    if (typeof v === 'string' && !v.trim()) err('i18n', `content ${path} is empty`);
  };
  const [a, b] = LANGS.map((l) => { const m = new Map<string, string>(); shape(content[l], l, m); return m; });
  const strip = (k: string) => k.slice(k.indexOf('.'));
  const ka = new Set([...a.keys()].map(strip));
  const kb = new Set([...b.keys()].map(strip));
  for (const k of ka) if (!kb.has(k)) err('i18n', `content: ${LANGS[1]}${k} is missing (exists in ${LANGS[0]})`);
  for (const k of kb) if (!ka.has(k)) err('i18n', `content: ${LANGS[0]}${k} is missing (exists in ${LANGS[1]})`);
}

// ---------------------------------------------------------------------------
// 7. Ids saved with progress stay stable (roadmap.lock.json)
// ---------------------------------------------------------------------------
const snapshot = () => ({
  note: 'Ids that progress is saved under. Written by `npm run lock-ids`. Do not edit by hand.',
  topics: Object.fromEntries(phases.flatMap((p) => p.modules.flatMap((m) => m.topics.map((x) => [x.id, x.title.en])))),
  projects: Object.fromEntries(list.map((p) => [p.id, p.name.en])),
  deliverables: Object.fromEntries(list.flatMap((p) => p.deliverables.map((d) => [`${p.id}/${d.id}`, d.title.en]))),
  certs: certs.map((c: { id: string }) => c.id),
  skills: skills.map((s: { id: string }) => s.id),
});
const now = snapshot();
if (!opt('--data') && !flag('--no-lock') && !flag('--write-lock') && existsSync(lockPath)) {
  const lock = JSON.parse(readFileSync(lockPath, 'utf8'));
  const cmp = (kind: string, old: Record<string, string>, cur: Record<string, string>) => {
    for (const [id, title] of Object.entries(old ?? {})) {
      if (!(id in cur)) err('ids', `${kind} "${id}" ("${title}") disappeared: saved progress would be orphaned. Restore it (you can mark it optional or reword it, never remove or reorder)`);
      else if (cur[id] !== title)
        err('ids', `${kind} "${id}" changed from "${title}" to "${cur[id]}". If topics were inserted or reordered, put them back and add new ones at the END. If it is only a wording fix, run \`npm run lock-ids\` to accept it`);
    }
  };
  cmp('topic', lock.topics, now.topics);
  cmp('project', lock.projects, now.projects);
  cmp('deliverable', lock.deliverables, now.deliverables);
  for (const id of lock.certs ?? []) if (!now.certs.includes(id)) err('ids', `cert "${id}" disappeared`);
  for (const id of lock.skills ?? []) if (!now.skills.includes(id)) err('ids', `skill "${id}" disappeared`);
}

// ---------------------------------------------------------------------------
// --urls: every reference must answer HTTP 200
// ---------------------------------------------------------------------------
if (flag('--urls')) {
  const UA = 'Mozilla/5.0 (compatible; roadmap-ref-check/1.0)';
  const check = async (id: string, url: string) => {
    const youtube = /(?:youtube\.com\/watch|youtu\.be\/)/.test(url);
    // YouTube answers 200 even for removed videos; its oEmbed endpoint answers 404/401 for them.
    const target = youtube ? `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(url)}` : url;
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const res = await fetch(target, { redirect: 'follow', headers: { 'user-agent': UA, accept: 'text/html,application/json;q=0.9,*/*;q=0.8', 'accept-language': 'en,pt-BR;q=0.8' }, signal: AbortSignal.timeout(20000) });
        await res.body?.cancel();
        if (res.status === 200) {
          if (!youtube && res.url && res.url !== url) warn('urls', `${id}: ${url} redirects to ${res.url} (consider using the final URL)`);
          return;
        }
        if (attempt === 2) err('urls', `${id}: ${url} answered HTTP ${res.status}${youtube ? ' (video unavailable)' : ''}`);
      } catch (e) {
        if (attempt === 2) err('urls', `${id}: ${url} failed (${(e as Error).message})`);
      }
    }
  };
  const entries = Object.entries(refs);
  let next = 0;
  await Promise.all(Array.from({ length: 6 }, async () => {
    while (next < entries.length) {
      const [id, r] = entries[next++];
      await check(id, r.url);
    }
  }));
  console.log(`Checked ${entries.length} reference URLs.`);
}

// ---------------------------------------------------------------------------
// Report
// ---------------------------------------------------------------------------
const mainModules = [...moduleById.values()].filter((m) => !m.optional).length;
console.log(
  `Roadmap: ${phases.length} phases, ${moduleById.size} modules (${mainModules} main), ${topicIds.size} topics, ` +
    `${list.length} projects, ${certs.length} certifications, ${Object.keys(refs).length} references.`,
);
for (const w of warnings) console.log(`  warning ${w}`);
for (const e of errors) console.log(`  ERROR   ${e}`);
if (errors.length) {
  console.log(`\n✗ ${errors.length} error(s). Fix them before building.`);
  process.exit(1);
}
if (flag('--write-lock')) {
  writeFileSync(lockPath, JSON.stringify(now, null, 2) + '\n');
  console.log(`Wrote ${lockPath}: from now on these ids must stay stable.`);
}
console.log(`✓ Roadmap is valid${warnings.length ? ` (${warnings.length} warning(s))` : ''}.`);
