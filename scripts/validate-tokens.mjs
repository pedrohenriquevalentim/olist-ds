#!/usr/bin/env node

/**
 * validate-tokens.mjs — guardrails de governança de tokens.
 *
 * Regras (ver .claude/skills/olist-ds-specialist/references/GOVERNANCA_TOKENS.md):
 *  1. Todo `var(--x)` usado em `.module.css` existe em src/generated/variables.css.
 *  2. `.module.css` não usa primitivos direto (cor `--color-<família>-<família>-N`,
 *     `--shape-*-<n>px`, `--font-size-<n>px`): passe pela camada semântica/de componente.
 *  3. `.module.css` não tem valor literal de cor (hex/rgb/hsl) nem de `px` fora de comentários.
 *  4. Em tokens-components.json, todo token referencia a camada de tema ({theme:...}) ou outro
 *     token de componente ({components:...}). Valor cru ou {base:...} pula a camada.
 *
 * Violações já existentes ficam em scripts/token-governance-baseline.json (dívida conhecida).
 * Violação nova, ou item do baseline que foi corrigido (e deve sair da lista), faz o script falhar.
 *
 * Uso: node scripts/validate-tokens.mjs   (npm run validate:tokens, roda no CI)
 */

import { readFileSync, readdirSync, statSync, existsSync } from 'fs';
import { join, relative } from 'path';

const ROOT = process.cwd();
const COMPONENTS_DIRS = [join(ROOT, 'src', 'components'), join(ROOT, 'src', 'organisms')];
const VARIABLES_FILE = join(ROOT, 'src', 'generated', 'variables.css');
const COMPONENT_TOKENS = join(ROOT, 'packages', 'design-tokens', 'tokens', 'tokens-components.json');
const BASELINE_FILE = join(ROOT, 'scripts', 'token-governance-baseline.json');

// Primitivo = token da camada base: nome de família base e valor literal (não é alias var()).
const BASE_NAME = /^--(color-(gray|blue|cyan|pink|green|red|yellow)-|shape-|font-size-|font-line-height-)/;
const LITERAL_COLOR = /#[0-9a-fA-F]{3,8}\b|\b(rgba?|hsla?)\(/;
const LITERAL_PX = /(?<![\w-])-?\d*\.?\d+px\b/;

function collectCssFiles(dir) {
  const files = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) files.push(...collectCssFiles(full));
    else if (entry.endsWith('.module.css')) files.push(full);
  }
  return files;
}

const stripComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '));

const variablesCss = readFileSync(VARIABLES_FILE, 'utf8');
const definedMap = new Map();
for (const m of variablesCss.matchAll(/^\s{2}(--[a-z0-9-]+):\s*([^;]+);/gm)) if (!definedMap.has(m[1])) definedMap.set(m[1], m[2].trim());
const defined = new Set(definedMap.keys());
const isPrimitive = (t) => BASE_NAME.test(t) && !definedMap.get(t).startsWith('var(');

const violations = []; // { rule, id, message }
const add = (rule, id, message) => violations.push({ rule, id: `${rule}:${id}`, message });

// ── Regras 1–3: CSS ──────────────────────────────────────────────────────────
for (const file of COMPONENTS_DIRS.filter((d) => existsSync(d)).flatMap(collectCssFiles)) {
  const rel = relative(ROOT, file);
  const css = stripComments(readFileSync(file, 'utf8'));

  const used = [...new Set([...css.matchAll(/var\((--[a-z0-9-]+)/g)].map((m) => m[1]))];
  for (const t of used) {
    if (!defined.has(t)) add('undefined-token', `${rel}:${t}`, `${rel}: ${t} não existe em variables.css`);
    else if (isPrimitive(t)) add('primitive', `${rel}:${t}`, `${rel}: usa primitivo ${t} (use o semântico ou de componente)`);
  }

  css.split('\n').forEach((line, i) => {
    const noVars = line.replace(/var\(--[a-z0-9-]+\)/g, '');
    if (LITERAL_COLOR.test(noVars)) add('literal-color', rel, `${rel}:${i + 1}: cor literal (use token de cor)`);
    else if (LITERAL_PX.test(noVars)) add('literal-px', rel, `${rel}:${i + 1}: valor em px literal (use rem/token)`);
  });
}

// ── Regra 4: cadeia 03 → 02 em tokens-components.json ───────────────────────
if (existsSync(COMPONENT_TOKENS)) {
  const walk = (obj, path) => {
    for (const [k, v] of Object.entries(obj)) {
      if (v && typeof v === 'object' && !('value' in v)) walk(v, [...path, k]);
      else {
        const value = v && typeof v === 'object' ? v.value : v;
        const name = [...path, k].join('/');
        if (typeof value !== 'string' || !value.startsWith('{')) {
          add('component-raw-value', name, `${name}: valor cru em tokens de componente (crie token de tema e referencie)`);
        } else if (value.startsWith('{base:')) {
          add('component-skips-theme', name, `${name}: aponta direto para base (${value}); passe por {theme:...}`);
        }
      }
    }
  };
  const root = JSON.parse(readFileSync(COMPONENT_TOKENS, 'utf8'));
  walk(root.component ?? root, []);
}

// ── Baseline ─────────────────────────────────────────────────────────────────
const baseline = new Set(existsSync(BASELINE_FILE) ? JSON.parse(readFileSync(BASELINE_FILE, 'utf8')).allowed : []);
if (process.argv.includes('--write-baseline')) {
  const { writeFileSync } = await import('fs');
  const allowed = [...new Set(violations.map((v) => v.id))].sort();
  writeFileSync(BASELINE_FILE, JSON.stringify({ comment: 'Dívida conhecida de governança de tokens. Só pode diminuir.', allowed }, null, 2) + '\n');
  console.log(`Baseline gravado com ${allowed.length} itens.`);
  process.exit(0);
}

const found = new Set(violations.map((v) => v.id));
const novas = violations.filter((v) => !baseline.has(v.id));
const resolvidas = [...baseline].filter((id) => !found.has(id));

if (novas.length === 0 && resolvidas.length === 0) {
  console.log(`✓ Tokens ok (${baseline.size} itens de dívida conhecida no baseline)`);
  process.exit(0);
}

if (novas.length) {
  console.error('✗ Violações de governança de tokens:\n');
  for (const v of novas) console.error(`  [${v.rule}] ${v.message}`);
}
if (resolvidas.length) {
  console.error('\n✗ Itens corrigidos que ainda estão no baseline (remova de scripts/token-governance-baseline.json):\n');
  for (const id of resolvidas) console.error(`  ${id}`);
}
process.exit(1);
