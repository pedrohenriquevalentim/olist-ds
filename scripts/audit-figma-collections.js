/**
 * Auditoria de coleções do Figma (somente leitura).
 * Cole no figma_execute (ou use_figma) do arquivo "Design System Olist" e compare com o baseline.
 * Reporta: valor cru em 03, 03 → 01 direto, tema com valor cru, alias quebrado,
 * nomes duplicados, tokens de 03 sem descrição ou com ALL_SCOPES.
 */
const cols = await figma.variables.getLocalVariableCollectionsAsync();
const vars = await figma.variables.getLocalVariablesAsync();
const byId = new Map(vars.map((v) => [v.id, v]));
const layer = new Map(cols.map((c) => [c.id, c.name.slice(0, 2)]));
const r = { rawIn03: [], c03to01: [], rawIn02: [], broken: [], dup: [], noDesc03: 0, allScopes03: [] };
const seen = new Set();
for (const v of vars) {
  const l = layer.get(v.variableCollectionId);
  const key = l + '|' + v.name;
  if (seen.has(key)) r.dup.push(key);
  seen.add(key);
  if (l === '03') {
    if (!v.description) r.noDesc03++;
    if (v.scopes.includes('ALL_SCOPES')) r.allScopes03.push(v.name);
  }
  for (const val of Object.values(v.valuesByMode)) {
    const alias = val && typeof val === 'object' && val.type === 'VARIABLE_ALIAS';
    if (!alias) { if (l === '03') r.rawIn03.push(v.name); if (l === '02') r.rawIn02.push(v.name); continue; }
    const t = byId.get(val.id);
    if (!t) { r.broken.push(v.name); continue; }
    if (l === '03' && layer.get(t.variableCollectionId) === '01') r.c03to01.push(v.name + ' -> ' + t.name);
  }
}
return r;
