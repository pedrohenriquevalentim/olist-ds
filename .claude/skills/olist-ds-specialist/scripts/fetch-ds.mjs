#!/usr/bin/env node

/**
 * fetch-ds.mjs — baixa o código real dos componentes e organismos do Olist DS
 * (repositório público no GitHub) para dentro de um protótipo, sem precisar
 * clonar o repo nem ter acesso ao GitHub Packages.
 *
 * Uso:
 *   node fetch-ds.mjs --list
 *   node fetch-ds.mjs <pasta-destino> Button InputText NoticeBar [--ref main]
 *   node fetch-ds.mjs <pasta-destino> Button --from /caminho/do/repo-olist-ds
 *
 * O que faz:
 *   1. Baixa src/components/<Nome>/ ou src/organisms/<Nome>/ (tsx, css, index.ts; sem testes, stories e mdx).
 *   2. Resolve dependências entre componentes (ex.: NoticeBar -> AlertBar -> ButtonIcon -> Icon).
 *   3. Baixa os tokens (variables.css) para <destino>/generated/variables.css.
 *   4. Mantém a estrutura components/, organisms/ e generated/, então os imports relativos
 *      e o `@import '../../generated/variables.css'` dos CSS Modules funcionam sem edição.
 *
 * Requer Node 18+ (fetch nativo). O repositório é público: não precisa de token.
 */

import { mkdirSync, writeFileSync, existsSync, readFileSync, readdirSync, statSync } from 'fs';
import { join, dirname, resolve, relative, posix } from 'path';

const REPO = 'pedrohenriquevalentim/olist-ds';
const SKILL_DIR = '.claude/skills/olist-ds-specialist';

const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(name);
  if (i === -1) return undefined;
  const value = args[i + 1];
  args.splice(i, 2);
  return value;
};
const hasFlag = (name) => {
  const i = args.indexOf(name);
  if (i === -1) return false;
  args.splice(i, 1);
  return true;
};

const ref = flag('--ref') ?? 'main';
const localRoot = flag('--from');
const listOnly = hasFlag('--list');
const withMeta = hasFlag('--with-meta');

const INCLUDE = (file) =>
  /\.(tsx|ts|css)$/.test(file) &&
  !/\.(test|stories)\.(tsx|ts)$/.test(file) &&
  !file.endsWith('.d.ts');

// ── Acesso ao repositório (GitHub ou pasta local) ───────────────────────────

async function listDir(path) {
  if (localRoot) {
    const dir = join(localRoot, path);
    if (!existsSync(dir)) return null;
    return readdirSync(dir).map((name) => ({
      name,
      type: statSync(join(dir, name)).isDirectory() ? 'dir' : 'file',
    }));
  }
  const res = await fetch(`https://api.github.com/repos/${REPO}/contents/${path}?ref=${ref}`, {
    headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'olist-ds-fetch' },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`GitHub API ${res.status} em ${path} (limite de 60 chamadas/hora sem token; use --from com um clone local se estourar)`);
  return (await res.json()).map((e) => ({ name: e.name, type: e.type }));
}

async function readFile(path) {
  if (localRoot) {
    const file = join(localRoot, path);
    return existsSync(file) ? readFileSync(file, 'utf8') : null;
  }
  const res = await fetch(`https://raw.githubusercontent.com/${REPO}/${ref}/${path}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Falha ao baixar ${path}: ${res.status}`);
  return res.text();
}

// ── Listagem ────────────────────────────────────────────────────────────────

if (listOnly) {
  for (const root of ['components', 'organisms']) {
    const entries = await listDir(`src/${root}`);
    const names = (entries ?? []).filter((e) => e.type === 'dir').map((e) => e.name);
    console.log(`\n${root} (${names.length}):\n  ${names.join(', ')}`);
  }
  process.exit(0);
}

const [destArg, ...requested] = args;
if (!destArg || requested.length === 0) {
  console.error('Uso: node fetch-ds.mjs <pasta-destino> <Componente...> [--ref main] [--from <repo-local>] [--with-meta]\n     node fetch-ds.mjs --list');
  process.exit(1);
}
const dest = resolve(destArg);

// ── Download com resolução de dependências ──────────────────────────────────

const done = new Set(); // "components/Button"
const queue = [];

async function locate(name) {
  for (const root of ['components', 'organisms']) {
    const entries = await listDir(`src/${root}/${name}`);
    if (entries) return root;
  }
  return null;
}

function enqueue(root, name) {
  const id = `${root}/${name}`;
  if (!done.has(id)) {
    done.add(id);
    queue.push({ root, name });
  }
}

for (const name of requested) {
  const root = await locate(name);
  if (!root) {
    console.error(`✗ ${name} não existe em src/components nem em src/organisms (use --list).`);
    process.exit(1);
  }
  enqueue(root, name);
}

const written = [];
while (queue.length > 0) {
  const { root, name } = queue.shift();
  const base = `src/${root}/${name}`;
  const entries = (await listDir(base)) ?? [];
  for (const entry of entries) {
    if (entry.type !== 'file') continue;
    const wanted = INCLUDE(entry.name) || (withMeta && entry.name.endsWith('.metadata.json'));
    if (!wanted) continue;
    const text = await readFile(`${base}/${entry.name}`);
    if (text == null) continue;
    const out = join(dest, root, name, entry.name);
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, text);
    written.push(relative(process.cwd(), out));

    // dependências: imports relativos que apontam para outro componente/organismo
    if (/\.(tsx|ts)$/.test(entry.name)) {
      for (const m of text.matchAll(/from\s+['"](\.{1,2}\/[^'"]+)['"]/g)) {
        const target = posix.normalize(posix.join(base, m[1]));
        const hit = target.match(/^src\/(components|organisms)\/([^/]+)/);
        if (hit) enqueue(hit[1], hit[2]);
      }
    }
  }
}

// tokens e tipos de módulo
const tokens = await readFile(`${SKILL_DIR}/references/variables.css`);
if (tokens == null) throw new Error('variables.css não encontrado na skill (rode npm run sync:skill no repo e faça merge).');
mkdirSync(join(dest, 'generated'), { recursive: true });
writeFileSync(join(dest, 'generated', 'variables.css'), tokens);
const dts = await readFile('src/css-modules.d.ts');
if (dts != null) writeFileSync(join(dest, 'css-modules.d.ts'), dts);

console.log(`✓ ${done.size} pasta(s) em ${relative(process.cwd(), dest) || '.'}:`);
for (const id of [...done].sort()) console.log(`  - ${id}`);
console.log('✓ generated/variables.css (tokens) e css-modules.d.ts');
console.log('\nImports no protótipo, por exemplo:');
console.log("  import { Button } from './ds/components/Button';");
console.log("  import './ds/generated/variables.css';");
