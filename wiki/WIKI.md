# Olist Design System — Wiki

**Pacote:** `@pedrohenriquevalentim/olist-ds@1.1.0`  
**Skill:** v3.26  
**Última atualização:** 2026-12-08  
**Gerado por:** `npm run wiki` (generate-wiki.mjs)

---

## Índice

1. [Visão Geral](#visão-geral)
2. [Componentes](#componentes)
3. [Pipeline de Build e Release](#pipeline-de-build-e-release)
4. [Skill Claude](#skill-claude)
5. [Sistema de Ícones](#sistema-de-ícones)
6. [Configuração do Figma](#configuração-do-figma)
7. [Scripts](#scripts)
8. [Compartilhamento](#compartilhamento)
9. [Troubleshooting](#troubleshooting)
10. [Changelog](#changelog)

---

## Visão Geral

O Olist Design System é uma biblioteca de componentes React + TypeScript publicada como `@pedrohenriquevalentim/olist-ds`.

Combina componentes React, Storybook, skill para Claude, integração com Figma via MCP e sistema de ícones centralizado.

**Números atuais:**

| Métrica | Valor |
|---|---|
| Componentes | 45 |
| Ícones SVG | 556 |
| Arquivos da Skill | 29 |
| Arquivos Figma permitidos | 1 |
| Versão npm | 1.1.0 |
| Versão skill | 3.26 |

## Componentes

### Lista Completa (45)

- `AlertBar` — `src/components/AlertBar/`
- `AlertDialog` — `src/components/AlertDialog/`
- `Avatar` — `src/components/Avatar/`
- `Badge` — `src/components/Badge/`
- `Breadcrumb` — `src/components/Breadcrumb/`
- `Button` — `src/components/Button/`
- `ButtonIcon` — `src/components/ButtonIcon/`
- `Calendar` — `src/components/Calendar/`
- `Card` — `src/components/Card/`
- `Checkbox` — `src/components/Checkbox/`
- `Chip` — `src/components/Chip/`
- `ContextSwitch` — `src/components/ContextSwitch/`
- `Drawer` — `src/components/Drawer/`
- `Dropdown` — `src/components/Dropdown/`
- `Icon` — `src/components/Icon/`
- `InputDate` — `src/components/InputDate/`
- `InputEmail` — `src/components/InputEmail/`
- `InputFile` — `src/components/InputFile/`
- `InputParagraph` — `src/components/InputParagraph/`
- `InputPassword` — `src/components/InputPassword/`
- `InputSearch` — `src/components/InputSearch/`
- `InputSelect` — `src/components/InputSelect/`
- `InputText` — `src/components/InputText/`
- `InputToken` — `src/components/InputToken/`
- `ItensMenuGlobal` — `src/components/ItensMenuGlobal/`
- `Link` — `src/components/Link/`
- `List` — `src/components/List/`
- `Logo` — `src/components/Logo/`
- `MenuGlobal` — `src/components/MenuGlobal/`
- `Modal` — `src/components/Modal/`
- `NotificationCard` — `src/components/NotificationCard/`
- `NotificationStack` — `src/components/NotificationStack/`
- `Overlay` — `src/components/Overlay/`
- `Pagination` — `src/components/Pagination/`
- `ProductSwitch` — `src/components/ProductSwitch/`
- `ProdutosOlistIcons` — `src/components/ProdutosOlistIcons/`
- `RadioButton` — `src/components/RadioButton/`
- `Scrollbar` — `src/components/Scrollbar/`
- `SegmentedButton` — `src/components/SegmentedButton/`
- `Stepper` — `src/components/Stepper/`
- `Table` — `src/components/Table/`
- `Tabs` — `src/components/Tabs/`
- `Toast` — `src/components/Toast/`
- `Toggle` — `src/components/Toggle/`
- `Tooltip` — `src/components/Tooltip/`

### Status de Migração de Ícones

| Componente | Status |
|---|---|
| AlertBar | ➖ Sem ícones |
| AlertDialog | ➖ Sem ícones |
| Avatar | ➖ Sem ícones |
| Badge | ➖ Sem ícones |
| Breadcrumb | ➖ Sem ícones |
| Button | ➖ Sem ícones |
| ButtonIcon | ➖ Sem ícones |
| Calendar | ➖ Sem ícones |
| Card | ➖ Sem ícones |
| Checkbox | ➖ Sem ícones |
| Chip | ➖ Sem ícones |
| ContextSwitch | ➖ Sem ícones |
| Drawer | ➖ Sem ícones |
| Dropdown | ➖ Sem ícones |
| Icon | ✅ Componente central |
| InputDate | ➖ Sem ícones |
| InputEmail | ➖ Sem ícones |
| InputFile | ➖ Sem ícones |
| InputParagraph | ➖ Sem ícones |
| InputPassword | ➖ Sem ícones |
| InputSearch | ➖ Sem ícones |
| InputSelect | ➖ Sem ícones |
| InputText | ➖ Sem ícones |
| InputToken | ➖ Sem ícones |
| ItensMenuGlobal | ➖ Sem ícones |
| Link | ➖ Sem ícones |
| List | ➖ Sem ícones |
| Logo | ➖ Sem ícones |
| MenuGlobal | ➖ Sem ícones |
| Modal | ➖ Sem ícones |
| NotificationCard | ➖ Sem ícones |
| NotificationStack | ➖ Sem ícones |
| Overlay | ➖ Sem ícones |
| Pagination | ➖ Sem ícones |
| ProductSwitch | ➖ Sem ícones |
| ProdutosOlistIcons | ➖ Sem ícones |
| RadioButton | ➖ Sem ícones |
| Scrollbar | ➖ Sem ícones |
| SegmentedButton | ➖ Sem ícones |
| Stepper | ➖ Sem ícones |
| Table | ➖ Sem ícones |
| Tabs | ➖ Sem ícones |
| Toast | ➖ Sem ícones |
| Toggle | ➖ Sem ícones |
| Tooltip | ➖ Sem ícones |

## Pipeline de Build e Release

### Fluxo do Release

```
npm run release
    │
    ├── 1. Valida branch main sem mudanças pendentes
    ├── 2. npm run pipeline (sanity check: tokens + tests + storybook)
    ├── 3. sync:skill + sync:skill-meta (atualiza docs e wiki)
    ├── 4. Cria branch release/<pacote>-v<versão>
    ├── 5. npm version patch|minor|major (bump)
    ├── 6. git push branch + abre PR automaticamente
    └── 7. CI publica no GitHub Packages após o merge do PR
```

### Pré-requisitos

- `GEMINI_API_KEY` em `.env`
- `dotenv` instalado (`npm i -D dotenv --legacy-peer-deps`)
- Git working directory limpo

### Todos os Scripts

| Comando | Executa |
|---|---|
| `npm run validate:icons` | `node scripts/validate-icon-migration.mjs` |
| `npm run validate:tokens` | `node scripts/validate-tokens.mjs` |
| `npm run sync:skill` | `node scripts/generate-token-catalog.mjs && node scripts/s...` |
| `npm run build:tokens` | `npm run build --workspace=packages/design-tokens && node ...` |
| `npm run build:tokens:sd` | `npm run build:sd --workspace=packages/design-tokens` |
| `npm run clean` | `rm -rf dist` |
| `npm run build` | `npm run clean && npm run build:tokens && node scripts/gen...` |
| `npm run dev` | `vite` |
| `npm run generate:tests` | `node scripts/generate-tests.mjs --missing` |
| `npm run generate:tests:all` | `node scripts/generate-tests.mjs --all` |
| `npm run generate:stories` | `node scripts/generate-stories.mjs --missing` |
| `npm run generate:stories:all` | `node scripts/generate-stories.mjs --all` |
| `npm run generate:icons` | `node scripts/generate-icons.mjs` |
| `npm run generate:all` | `node scripts/generate-tests.mjs --missing && node scripts...` |
| `npm run test` | `vitest` |
| `npm run test:run` | `vitest run` |
| `npm run test:coverage` | `vitest run --coverage` |
| `npm run storybook` | `storybook dev -p 6006` |
| `npm run build-storybook` | `storybook build` |
| `npm run lint` | `eslint src/` |
| `npm run prepublishOnly` | `npm run build` |
| `npm run pipeline` | `npm run build:tokens && npm run generate:all && npm run l...` |
| `npm run version:skill` | `node scripts/version-skill.mjs` |
| `npm run release` | `node scripts/release.mjs` |
| `npm run mcp:figma` | `figma-mcp` |
| `npm run sync:skill-meta` | `node scripts/sync-skill-meta.mjs` |
| `npm run wiki` | `node scripts/generate-wiki.mjs` |
| `npm run postrelease` | `npm run wiki` |
| `npm run chromatic` | `npx chromatic --project-token=$CHROMATIC_PROJECT_TOKEN` |

## Skill Claude

### Versão: v3.26

**Localização:** `.claude/skills/olist-ds-specialist/`

### Arquivos da Skill (29 total)

**Raiz (7):**
- `CHANGELOG.md`
- `README.md`
- `SETUP.md`
- `SKILL.md`
- `component-registry.json`
- `figma-config.json`
- `globals.md`

**Referências (22):**
- `CHECKLIST_REVISAO.md`
- `COMPONENTES.md`
- `CORES.md`
- `ESPACAMENTO.md`
- `FIGMA_CONFIG.md`
- `GLOSSARIO_PAPEIS_TEXTO.md`
- `GOVERNANCA_TOKENS.md`
- `HARNEES_TELAS.md`
- `ICONES_CATALOGO.md`
- `ILUSTRACOES.md`
- `MAPA_FONTES.md`
- `METADATA_SCHEMA.md`
- `ORGANISMOS.md`
- `PADROES.md`
- `PROTOTIPOS_INTERATIVOS.md`
- `SDD_AVANCADO.md`
- `SDD_PARA_TELA.md`
- `TEMPLATES_PRODUTO.md`
- `TIPOGRAFIA.md`
- `TOKEN_CATALOG.md`
- `UX_WRITING.md`
- `VISAO_GERAL.md`

### Auto-gerados vs Manuais

**Auto-gerados** (por `npm run build`): COMPONENTES.md, MAPA_FONTES.md, VISAO_GERAL.md (parcial)

**Manuais** (não são sobrescritos): CHECKLIST_REVISAO.md, CORES.md, ESPACAMENTO.md, FIGMA_CONFIG.md, GLOSSARIO_PAPEIS_TEXTO.md, GOVERNANCA_TOKENS.md, HARNEES_TELAS.md, ICONES_CATALOGO.md, ILUSTRACOES.md, METADATA_SCHEMA.md, ORGANISMOS.md, PADROES.md, PROTOTIPOS_INTERATIVOS.md, SDD_AVANCADO.md, SDD_PARA_TELA.md, TEMPLATES_PRODUTO.md, TIPOGRAFIA.md, TOKEN_CATALOG.md, UX_WRITING.md, VISAO_GERAL.md

### Como Usar — Slash Commands

| Comando | Para quem | O que faz |
|---|---|---|
| `/ds-tela <sdd-ou-prd>` | Dev de BU | gera tela React a partir de SDD/PRD |
| `/ds-figma <sdd-ou-prd>` | Designer/Dev | cria telas no Figma com instâncias reais do DS |
| `/ds-construir <intenção-ou-figma-url>` | Mantenedor DS | cria ou evolui componente no Figma |
| `/ds-implementar <figma-url>` | Dev de BU | converte tela Figma em JSX tipado |
| `/ds-handoff <figma-url(s)>` | Qualquer dev | gera manifesto Markdown de handoff para PR |
| `/ds-componente <figma-url>` | Mantenedor DS | gera componente DS completo (6 arquivos + docs Figma) |
| `/ds-revisar + código ou screenshot` | Qualquer dev | revisa tela/código contra padrões do DS |
| `/ds-sync` | Mantenedor DS | sincroniza inventário de componentes das libraries Figma |

**No Claude Code — exemplos:**
```
/ds-tela [COLAR O SDD]
/ds-figma [COLAR O SDD]
/ds-construir https://www.figma.com/design/XXXX/YYYY?node-id=123:456
/ds-implementar https://www.figma.com/design/XXXX/YYYY?node-id=123:456
```

**Ou invocar por descrição (detecção automática):**
```
Use $olist-ds-specialist para criar a tela deste SDD:
[COLAR O SDD]
```

**No Claude.ai (sem terminal):**
1. Settings → Connectors → Figma → Connect
2. Customize → Skills → Upload → selecionar pasta da skill
3. Iniciar conversa e usar um dos slash commands acima

### Regras Críticas v3.26

_Seção Regras Críticas não encontrada no SKILL.md_

## Sistema de Ícones

### Arquitetura

```
src/components/Icon/     → Componente React
src/assets/icons/svgs/   → 556 SVGs (24px, Outline, currentColor)
```

### Uso

```tsx
import { Icon } from '@pedrohenriquevalentim/olist-ds';

<Icon name="check" size={20} />
<Icon name="chevron-right" size={16} color="var(--color-blue-500)" />
```

### Tamanhos

| Contexto | Tamanho |
|---|---|
| Botão small | 16px |
| Botão medium | 20px |
| Botão large | 24px |

### Validação

```bash
npm run validate:icons
# ✅ = migração completa
# ❌ = componentes pendentes
```

## Configuração do Figma

### Arquivo: `.claude/figma-config.json`

**Status:** ✅ Configurado
**Libraries configuradas:** 1
**searchPriority entries:** 1

### Libraries por Prioridade

| Prioridade | Library | Descrição |
|---|---|---|
| 1 | **design system (base)** | Adotada em 2026-07-03 como única referência para construção de telas (decisão permanente, substitui a hierarquia anterior de 6 libraries) |

### Blocked Libraries

- **Design System - Components Web (AS-IS)** — Arquivo AS-IS descontinuado como referência direta. Substituído pela library [design system] components web via libraryKey.
- **AI Components** — Bloqueada permanentemente desde 2026-07-03 — design system (base) adotada como única referência para construção de telas. Era a library master antes dessa decisão. Dados preservados (fileKey/libraryKey) para eventual reversão futura.
- **ERP components** — Bloqueada permanentemente desde 2026-07-03 — ver motivo em 'AI Components' acima.
- **ERP recursos** — Bloqueada permanentemente desde 2026-07-03 — ver motivo em 'AI Components' acima.
- **ERP style guide** — Bloqueada permanentemente desde 2026-07-03 — ver motivo em 'AI Components' acima.
- **[design system] components web** — Bloqueada permanentemente desde 2026-07-03 — ver motivo em 'AI Components' acima.

### Como Extrair fileKey

```
URL:     https://www.figma.com/design/ABC123/nome
FileKey: ABC123
```

### Setup

```bash
cp .claude/skills/olist-ds-specialist/figma-config.example.json .claude/figma-config.json
# Editar com seus fileKeys
echo '.claude/figma-config.json' >> .gitignore
```

## Scripts

### Disponíveis em `scripts/`

- `copy-css.mjs`
- `copy-tokens.mjs`
- `generate-icons.mjs`
- `generate-index.mjs`
- `generate-stories.mjs`
- `generate-tests.mjs`
- `generate-token-catalog.mjs`
- `generate-wiki.mjs`
- `release.mjs`
- `sync-skill-meta.mjs`
- `sync-skill.mjs`
- `validate-icon-migration.mjs`
- `validate-tokens.mjs`
- `version-skill.mjs`

### Principais

| Script | Propósito | Quando Usar |
|---|---|---|
| `sync-skill.mjs` | Atualiza skill com código | Após mudar componentes |
| `validate-icon-migration.mjs` | Verifica URLs do Figma | Antes de release |
| `extract-icons-from-figma.mjs` | Exporta ícones do Figma | Ao adicionar ícones |
| `generate-wiki.mjs` | Gera este Wiki | Automaticamente no release |

## Compartilhamento

### O Que Compactar

```bash
cd .claude/skills
zip -r olist-ds-specialist.zip olist-ds-specialist/
```

### O Que NÃO Vai

- `.claude/figma-config.json` (específico do projeto)
- `.claude/settings.local.json`
- `.claude/worktrees/`
- `.env`

### Setup do Destinatário

```bash
# 1. Extrair e copiar skill
unzip olist-ds-specialist.zip
cp -r olist-ds-specialist/ .claude/skills/olist-ds-specialist/

# 2. Configurar Figma
cp .claude/skills/olist-ds-specialist/figma-config.example.json .claude/figma-config.json
# Editar com fileKeys próprios

# 3. Gitignore
echo '.claude/figma-config.json' >> .gitignore
```

## Troubleshooting

### GEMINI_API_KEY não definida

```bash
echo 'GEMINI_API_KEY=sua-chave' > .env
# Adicionar "import 'dotenv/config';" no topo dos scripts generate-*.mjs
```

### Git working directory not clean

```bash
git add . && git commit -m "chore: prepare release" && npm run release
```

### npm install ERESOLVE (Storybook v8 vs v10)

```bash
npm install --save-dev PACOTE --legacy-peer-deps
```

### Ícones não aparecem

1. SVGs existem em `src/assets/icons/svgs/`?
2. SVGs usam `currentColor`?
3. SVGs têm `viewBox` definido?

### Claude não respeita figma-config

1. `.claude/figma-config.json` existe?
2. `searchPriority` tem os libraryKeys corretos?
3. Skill v3.26 instalada?
4. O prompt inclui instrução para ler `figma-config.json` antes do Figma MCP?

## Changelog

## v3.26 (2026-12-08) — organismos em React, tipografia H6, governança de tokens e protótipos sem o repo

#### Added

- **Organismos em React (`src/organisms/`):** `NoticeBar`, `EmptyState`, `ContentCard` (com prop `padding`) e `FloatingActionBar`; Storybook em `Organisms/`. Documentados em `ORGANISMOS.md` v1.2.
- **Lote 7 de componentes:** Modal, AlertBar, Calendar, Table e Scrollbar, mais ajustes em Chip, Stepper, Toggle, Toast, AlertDialog e SegmentedButton.
- **Heading H6 (16/24):** novo estilo `text/H6` e tokens `text-heading-h6-*`; o H5 passou a 20/24 e os usos antigos de H5 migraram para H6.
- **Governança de tokens:** `scripts/validate-tokens.mjs` com baseline no CI e regras em `GOVERNANCA_TOKENS.md` §1.1; novos tokens `color/shape/*` e `font/size/x2_5 (20px)`.
- **Protótipos interativos sem o repo:** `references/PROTOTIPOS_INTERATIVOS.md`, `scripts/fetch-ds.mjs` (baixa componentes, organismos, dependências e tokens do GitHub), `templates/prototipo-vite/` e `references/variables.css` (snapshot dos tokens gerado no sync).
- **Registry e metadata:** `component-registry.json` sincronizado com a library publicada (keys, variantes, propriedades, `text/H6`); `componentKey` preenchido nos `.metadata.json` de componentes e organismos.

#### Changed

- **`sync-skill.mjs`:** passou a ler `src/organisms/` (COMPONENTES, MAPA_FONTES e VISAO_GERAL) e a lista de componentes do VISAO_GERAL deixou de ficar parada.
- **`TIPOGRAFIA.md`:** tabela da escala de headings H1–H6.
- **`GLOSSARIO_PAPEIS_TEXTO.md` e `TIPOGRAFIA.md`:** Heading = H4, Section Title = H6 e Métrica = H3 por token semântico `--text-heading-*`, sem px fixo; o peso do Heading segue o token (600, antes documentado como 700).

## v3.25 (2026-10-23) — Content Card, ilustrações e intenção (danger)

### component-registry.json + referências + decisões + scripts

**Arquivos modificados:** `component-registry.json`, `figma-config.json`, `globals.md`, `SKILL.md`, `references/{ORGANISMOS,HARNEES_TELAS,CHECKLIST_REVISAO,GOVERNANCA_TOKENS,CORES,ESPACAMENTO,UX_WRITING,TEMPLATES_PRODUTO,VISAO_GERAL,FIGMA_CONFIG}.md`, `references/templates/{landing,dashboard}.json`, `references/TOKEN_CATALOG.md` (regenerado), `cases/{caso-3-revisar,caso-4-figma,caso-5-construir}.md`, `decisions/{INDEX,CHANGELOG}.md`, `decisions/technical/{TOKENS,COMPONENTES_REACT,ACESSIBILIDADE}.md`, `decisions/ux-design/COMPONENTES_POR_ZONA.md`, `../../../scripts/{generate-token-catalog,sync-skill-meta}.mjs`
**Arquivos criados:** `references/ILUSTRACOES.md`, `references/ilustracoes-catalogo.json`, `decisions/ux-design/INTENCAO_ACOES.md`, `decisions/ux-design/ILUSTRACOES_E_CONTENT_CARD.md`

#### Added

- **Intenção `danger` em Button, Button Icon e Link (2026-10-22):** `type` = primary, secondary, tertiary (hierarquia) e `intent` = default, danger (significado), no mesmo vocabulário de Badge, Toast e Alert Bar. Button 144 → 216 variantes, Button Icon 48 → 72, Link 6 → 16. Secundário e terciário danger são novos; disabled ignora a intenção. Decisão em `decisions/ux-design/INTENCAO_ACOES.md`.
- **Link com `disabled`, `lead icon` e `action icon`:** o boolean `new page` foi renomeado para `action icon` (valores preservados); `lead icon` (esquerda, desligado por padrão) é novo.
- **Tokens da intenção:** semânticos `color-(text|shape)-(enabled|hover|pressed)-negative` e `color-background-(hover|pressed)-negative`; base `effects-(hover|pressed)-red-600-8|16` e `red-500-12|24`; componente `button-*-(secondary|tertiary)-danger-*`, `button-border-color-secondary-danger-*`, `link-*-danger-*`, `link-*-disabled`, `link-shape-color-hover`. Contraste de red 600: 4,75:1 sobre `surface-container`, 4,3:1 sobre `surface-system`.
- **Content Card (organismo, zonas C–F, 2026-10-22):** card com 4 slots (mídia, ação, corpo, rodapé) para compor átomos do DS; 45 variantes (`surface` padrão/sutil/destaque × `state` enabled/hover/focused/selected/disabled × `layout` vertical/horizontal/horizontal invertido); padding por override com 4 tokens; sombra de repouso `.shadow/.level 1` e hover `.level 2`; 14 composições de referência no Figma. Entra na Landing e no Dashboard (`templates/landing.json` e `dashboard.json`). Peça interna `.[base] media placeholder`.
- **`ilustracao` (moldura das ilustrações do brand, 2026-10-22):** `tamanho` (2xs 64 a xl 480) × `proporção` (4:3, 1:1, 16:9, 3:1) × `fundo` (nenhum, neutro, destaque, claro) + propriedade `ilustração` (INSTANCE_SWAP, 90 artes como valores preferidos). Peças internas `.[base] illustration` (60 cenas: 4 categorias × color/outline × cena × paleta base/recolor) e `.[base] illustration asset` (30 objetos), em prancheta 4:3. Outline acompanha o tema por tokens; color usa `fundo=claro` no escuro. Catálogo e regras em `references/ILUSTRACOES.md` e `references/ilustracoes-catalogo.json`.
- **Tokens novos:** famílias `content-card-*`, `media-placeholder-*` e `illustration-*`; degradê suave `color-background-gradient-soft-start|end` (claro blue 50 → cyan 50; escuro blue 800 → cyan 900), único degradê do DS; `shape-spacing-20px`; `menu-container-spacing-gap-item|indent` e `menu-menu-item-shape-color-hover|pressed` (Novo Menu Accordion); `product-launcher-tile-size-label-height` (rótulo de 2 linhas, tile de 98px) e `product-launcher-row-border-radius-icon-box`.
- **Registry:** `Content Card`, `Ilustracao` e `Menu Item` adicionados; `Menu Accordion` registrado como WIP (não publicado); `.[base] media placeholder`, `.[base] illustration` e `.[base] illustration asset` em `excludedInternal`; `syncDiff.sync_2026_10_23`. Library republicada em 2026-10-23 (00:22Z) e verificada por `search_design_system` e `use_figma`.
- **`CHECKLIST_REVISAO.md` seção 13** (intenção danger, ilustrações e Content Card) e linhas de UX Writing para ação danger e texto alternativo de ilustração.
- **`caso-5-construir.md`:** lições práticas da Plugin API (adicionar dimensão de variante renomeando, mover clones para o set, mapear tokens por nome, constraints SCALE em arte vetorial, converter raios/traços/texto em vetor, `outlineStroke` devolve o nó na página, slots e modo de tema forçado).

#### Changed

- **Button / Button Icon:** `type=danger` deixou de existir; o antigo danger é `type=primary` + `intent=danger` (sem mudança visual, instâncias migraram sozinhas). Tokens `button-(color|font-font-color)-danger-*` renomeados para `…-primary-danger-*`. No Button Icon, o glifo de secundário e terciário passou a usar o token de cor do texto (antes cor fixa no hover/pressed, sem tema escuro).
- **`HARNEES_TELAS.md` v3.1:** o primary danger conta para o limite de 1 primary por tela; variantes obrigatórias e contextos de Button, Link, `ilustracao` e Content Card; padrão Empty State usa a `ilustracao`.
- **Content Card deixa de ser organismo `planned`:** `ORGANISMOS.md` v1.1, `globals.md`, `TEMPLATES_PRODUTO.md` v2.1 e os JSONs de Landing e Dashboard.
- **`TOKEN_CATALOG.md`:** 1.537 variáveis (937 de componente); `scripts/generate-token-catalog.mjs` passou a catalogar `content-card`, `media-placeholder` e `illustration`. `scripts/sync-skill-meta.mjs` ganhou descrições dos novos arquivos.
- **`globals.md`:** invariantes 8 (hierarquia e intenção separadas) e 9 (ilustração só pela moldura), inventário e regras "Nunca" atualizados.

#### Removed

- **Degradês fortes (marca e profundo) e a superfície `marca` do Content Card:** avaliados e retirados por ficarem pesados; o layout "mídia de fundo" saiu junto (dependia da superfície marca). Variáveis `content card/color/*` correspondentes, `color/background/gradient/(marca|profundo|overlay)`, `effects/overlay/brand 0%` e os tokens escuros do `media placeholder` foram apagados.

#### Pendente

- **React:** `Button` com `intent`, `Link` (não existe em React) e Content Card só entram quando o usuário pedir; `COMPONENTES.md` segue gerado só dos componentes React existentes.
- **Item de lista/menu com `intent`** (print "Estornar pagamento" em lista de ações) e **Alert Dialog** (`type=destructive`) ainda usam outro vocabulário.
- **Novo Menu Accordion (WIP):** `menu accordion` não publicado; `menu item` publicado mas não usar em telas. Decisão pendente sobre substituir ou não o `menu-global`.
- **Ilustrações:** confirmar com o brand os pares base/recolor atribuídos por posição (Finanças 01 e PDV 01, 03, 04 color); sem versão escura das cenas color; mídia horizontal do Content Card fixa em 96px (só objeto `xs`).
- **Content Card:** `card` editorial antigo mantido até a migração; sem átomos de timeline ou skeleton.
- **Ícone de 28px da linha do Product Launcher:** token ainda pendente.

---

## v3.24 (2026-10-20) — organismos, templates por zonas e componentes novos

### component-registry.json + globals.md + referências + figma-config.json

**Arquivos modificados:** `component-registry.json`, `figma-config.json`, `globals.md`, `references/TEMPLATES_PRODUTO.md`, `references/HARNEES_TELAS.md`, `references/VISAO_GERAL.md`, `references/PADROES.md`, `cases/caso-4-figma.md`, `decisions/INDEX.md`, `decisions/ux-design/COMPONENTES_POR_ZONA.md`
**Arquivos criados:** `references/ORGANISMOS.md`, `references/templates/{landing,landing-foco,dashboard,list,record,settings,wizard,estados}.json`

#### Added

- **Organismos:** `Page Header`, `Notice Bar`, `Empty State`, `Dataset`, `Floating Action Bar`, `KPI Strip` e `Chart Card`, com keys, variantes e regras em `ORGANISMOS.md` e no registry (`kind: organism`, `allowedZones`).
- **Tabela v2 e peças:** `Table Row`, `Table Head Row`, `Table Cell`, `Table Head Cell`, `Table Toolbar`, `Status Pill`, `Column Manager`, `Column Item`.
- **Gráficos:** `Metric`, `Chart Bar`, `Chart Line`, `Chart Donut`, `Chart Legend`, `Chart Legend Item`, `Chart Tooltip`.
- **Outros:** `Product Switch` (uso exclusivo no Menu Global; o Product Launcher é peça interna), `Scrollbar`, `Modal`, `Progress Bar` (WIP).
- **8 templates por zonas** (Landing, Landing foco, Dashboard, List, Record, Settings, Wizard, Estados) com metadata em JSON, válidos para todos os produtos: ERP, Conta Digital, New Hub, E-commerce, Capital (Crédito), PDV, Envios e, no futuro, Checkout Admin. Matriz produto → `Menu Global` · `Produto=` → templates prováveis em `TEMPLATES_PRODUTO.md`.
- **Organismos planejados** (sinalizados com `*` nos templates): Content Card, Form Section, Section Rail, Summary Panel, Onboarding Checklist, Dashboard Toolbar, Hero, topo simples do Page Header, modo wizard do Floating Action Bar.

#### Changed

- **`Table`:** nova key `12ba612d280690ef4136a91d3396da8decc1c42f` (Tabela v2, variante `seleção`); a anterior (`00db8a69…`, `striped` × `caption`) saiu da library. Listagens usam o `Dataset`.
- **Escala de controles:** `size = big 40px · medium 36px · small 32px` no Button e Button Icon; inputs, Select, Dropdown, Context Switch, Segmented, Paginator, Tabs e List em 40px. `Checkbox` e `Radio Button` ganharam `size`.
- **`Dropdown`:** `type = single select | multi select` e borda em todos os estados.
- **`Context Switch`:** só o texto principal; a descrição aparece apenas nas listas.
- **`HARNEES_TELAS.md` v3.0:** Seção 1 reescrita (zonas globais A, B0, B, C–F, G, R e camadas); limites e contextos por organismo; gate usa produto + template + JSON.
- **Regras removidas:** alturas fixas de zona (116/72/48px), `#F1F0E8`/`#fcfbf8`, exigência de `size=small` na Zona C e label oculto do `input search` (a busca agora vive dentro do Dataset).
- **Correções de publicação:** `Modal` (slot sem uso removido), `Chart Legend Item` (propriedade `valor` duplicada renomeada) e `Table Toolbar` (set de variante única convertido em componente).

#### Added (2026-10-20, pós-export de tokens)

- **`scripts/generate-token-catalog.mjs`** (chamado por `npm run sync:skill`): gera `references/TOKEN_CATALOG.md` a partir de `src/generated/variables.css`, com valores resolvidos no tema claro e escuro e as famílias novas (chart, floating-action-bar, product switch/launcher, status pill, column manager, table v2, dropdown com borda). Antes o arquivo dizia "auto-gerado", mas nenhum script o gerava.
- **`CHECKLIST_REVISAO.md`:** validado contra os tokens reais (`--button-color-primary`, `--color-background-disabled-neutral`, `--table-head-font-size` e `--table-head-font-weight` não existem e foram corrigidos), escala de controles 40/36/32, sidebar de 304px, radius por token, alvo de toque (WCAG 2.2, 24×24px) e nova seção 12 (templates e organismos).

- **Botão small com mais respiro (2026-10-20):** `button/spacing/padding-small` passou de 8px para 12px (alias `shape/spacing/x1_5`), para o texto não ficar colado nas bordas. Novo token `button/spacing/padding-icon-small` (8px) mantém o `button icon` small e o botão só com ícone em 32×32. Medido no Figma: sem novos estouros em Page Header, tabela, toolbar, Notice Bar, Empty State e Toast. `variables.css` e `TOKEN_CATALOG.md` refletem o novo valor só depois do próximo export + `npm run build:tokens` + `sync:skill`.

- **Product Switch compacto (2026-10-21):** nova propriedade `modo` (expandido | compacto). O compacto (40×40, ícone de 9 pontos) serve ao menu recolhido e abre o Product Launcher à direita. Token novo `product switch/size/compact`.

- **Ícones do launcher coloridos (2026-10-21):** o fundo da caixa do ícone no hero, tile e row passa a usar o novo semântico `color/background/enabled/product <produto>` (8 tokens, ramp 500) com o glifo branco (`product icon` `theme=dark`). O token neutro `product launcher/color/icon box` foi removido.

#### Pendente

- **React:** `size`, tokens novos e `metadata.json` (com `allowedZones`) dos organismos só entram quando o usuário pedir; `COMPONENTES.md` segue gerado só dos 14 componentes React.
- **`Menu Global`:** sem variante `Produto` para PDV e Checkout Admin.
- **Organismos planejados** ainda não existem no Figma.
- ~~Verificar após o `build:tokens` que o `variables.css` não use os 199 tokens podados.~~ Feito em 2026-10-20: tokens regenerados e `TOKEN_CATALOG.md` regenerado por `scripts/generate-token-catalog.mjs`.

---

## v3.23 (2026-10-15) — calendar month

### component-registry.json + figma-config.json — `.[base] calendar month`

**Arquivos modificados:** `component-registry.json`, `figma-config.json`

#### Added

- **`.[base] calendar month`** (peça interna, nodeId `11829:662`): component set com `state` = enabled, hover, pressed, selected, disabled e propriedade de texto `label`. Compõe a seleção de meses (view=months) do `calendar`, no mesmo papel do `.[base] calendar day` para os dias.
- **16 variáveis `calendar/month/*`** em `03. component tokens` (altura, radius, padding, 5 fills, tipografia, 5 cores de texto), como alias dos mesmos alvos de `calendar/day/*`.
- **`Calendar`** no registry (keys `770014e4…` atual e `c4d9635b…` anterior; variantes view × week start × weekday format × state).

#### Changed

- **Views `months` (enabled e disabled) do `calendar`:** os 12 frames soltos de mês de cada view viraram instâncias de `.[base] calendar month`; Out segue selecionado na view enabled.

#### Pendente

- Nenhum. Library publicada e verificada via `search_design_system` em 2026-10-15: as 16 variáveis `calendar/month/*` estão disponíveis (inclui `border radius/default` e `font/color/disabled`, que só apareceram após a segunda publicação). `.[base] calendar month` não é listado na busca por ser peça interna ('.'-prefixada), como o `.[base] calendar day`.

---

## v3.23 (2026-10-15) — 4ª rodada de /ds-sync

### component-registry.json + figma-config.json + globals.md + referências — library republicada

**Arquivos modificados:** `component-registry.json`, `figma-config.json`, `globals.md`, `references/FIGMA_CONFIG.md`, `references/HARNEES_TELAS.md`, `references/TEMPLATES_PRODUTO.md`, `references/SDD_PARA_TELA.md`, `references/PADROES.md`, `src/components/MenuGlobal/MenuGlobal.metadata.json`

#### Added

- **Novos componentes na `design system (base)`:** `stepper` (`6f23a3d9…`), `toast` (`014c6c6d…`), `alert dialog` (`396a32ed…`), `input date` (`5a09ca8a…`) e `accordion` (`9ad98a94…`). Variantes ainda não mapeadas — confirmar via `get_metadata` com link do Figma.
- **`calendar`:** segundo component set (`770014e4…`); `c4d9635b…` mantido.
- **Tabela confirmada via `get_metadata` (nó `11554:26`):** component set `table` (`00db8a69…`, variantes `striped` × `caption`) com peças internas `.[base] table cell` e `.[base] table caption`.

#### Changed

- **Zona E (tabelas):** usar o component set `table` em vez de `TableCellExtended`/`head`/`simple cell`/`table column`, que deixaram de ser publicados (`globals.md`, `HARNEES_TELAS.md`, `TEMPLATES_PRODUTO.md`, registry marca `TableCellExtended` como `deprecated`).
- **`menu-global` é o único menu:** `menu erp` removido do uso por decisão do usuário (2026-10-15); `globals.md`, `HARNEES_TELAS.md`, `TEMPLATES_PRODUTO.md` e `FIGMA_CONFIG.md` atualizados, e `MenuErp` trocado por `MenuGlobal` em `SDD_PARA_TELA.md` e `PADROES.md`.
- **`MenuGlobal.metadata.json`:** "usar Menu ERP na Zona B" → "usar o painel secundário do ItensMenuGlobal".
- **Peças internas `.[base] table cell`/`table caption`** adicionadas a `excludedInternal`; exemplos `.menu erp/stage14` removidos.

#### Pendente

- Confirmar via `use_figma` como ajustar linhas/colunas e preencher o conteúdo do `table`.
- `card-notification` segue sem component set público (só peças internas, já sumidas da busca).

---

## v3.22 (2026-09-29) — auditoria de conformidade do core

### Enforcement de tokens semânticos, dark mode e WCAG 2.1 AA

**Arquivos modificados:** `globals.md`, `decisions/technical/TOKENS.md`, `decisions/technical/ACESSIBILIDADE.md`, `references/CHECKLIST_REVISAO.md`, `cases/caso-4-figma.md`

#### Fixed

- **Contradição crítica em `TOKENS.md`:** o exemplo "✅ Correto para Figma Plugin API" mostrava RGB hardcoded (`node.fills = [{ color: { r: 0.039... } }]`), contradizendo diretamente a regra do `globals.md` que proíbe RGB sem binding. Corrigido: o exemplo agora mostra `importVariableByKeyAsync` + `setBoundVariableForPaint` com RGB apenas como fallback de renderização; RGB sem binding explicitamente marcado como `❌ Proibido`.
- **`CHECKLIST_REVISAO.md` descrevia valores absolutos em vez de tokens:** seções 1 (Tipografia), 2 (Cores), 3 (Espaçamento) e 6 (Estados) usavam pixels, hex e nomes de cor primitivos ("14px", "#fcfbf8", "blue-500", "gray-100", "2px blue-500") em vez de referências a tokens semânticos. Substituídas por nomes de variável CSS reais (`var(--color-background-surface-container)`, `var(--shape-spacing-24px)`, etc.).

#### Added

- **`CHECKLIST_REVISAO.md` — Seção 11: Modo Escuro** (nova): 4 itens de verificação de compatibilidade dark mode, incluindo ausência de hex fixo e contraste 4.5:1 nos dois modos.
- **`globals.md` — Invariante 7:** "Tokens semânticos são o mecanismo de dark mode — nenhum fill/stroke de cor primitiva ou hex fixo é aceito; verificar compatibilidade nos dois modos antes de concluir qualquer caso que produza UI."
- **`globals.md` — Invariante 4 atualizado:** reforça que no Figma Plugin API o binding obrigatório é via `importVariableByKeyAsync` + `setBoundVariableForPaint`.
- **`cases/caso-4-figma.md` — step 11 (checklist final):** dois novos itens obrigatórios — verificação de binding semântico em fills/strokes de frames custom e verificação de dark mode via `get_screenshot`.
- **`decisions/technical/ACESSIBILIDADE.md`:** "WCAG AA" → "WCAG 2.1 AA"; contraste 4.5:1 explicitamente exigido em modo claro **e** escuro (SC 1.4.3).

---

## v3.22 (2026-09-25) — 2ª rodada

### component-registry.json + figma-config.json + globals.md — 2ª rodada de /ds-sync

**Arquivos modificados:** `component-registry.json`, `figma-config.json`, `globals.md`

#### Fixed

- **Drawer componentKey:** era `null` — resolvido para `f466ce17b00d813e1a9e48fdbf4030980371e6c5`.

#### Added

- **Loading** adicionado ao registry (key `0d32737ae3b73820a283a1453b7e85d9ffa5c669`, category: feedback) — estava no inventário do `globals.md` mas sem entry no registry.
- **Chart Bar Up / Bar Down / Bar Variation / Chart Pie** adicionados ao registry com seus componentKeys (category: data-visualization) — estavam no inventário mas sem componentKeys.
- **Update** (ícone individual, key `d6a0734de0d76ea39dd0adfc3e0a356e900bf663`) adicionado ao registry.
- **File Pie Chart** (ícone individual, key `39806c4ceeffa09ff8a020b656cfb528e60d6005`) adicionado ao registry.
- `totalComponents` atualizado: 63 → 71.

#### Gaps identificados

- **Modal** — busca `modal` retornou `card` mas não um component_set `modal`. Ainda WIP, componentKey: null.
- **Overlay** — não retornou em busca direta; pode ser sinônimo do Drawer ou não publicado.
- **Menu** (key `4a05e281...`) — variantsConfirmed: false, aguarda URL do Figma.

---

## v3.22 (2026-09-25)

### globals.md + HARNEES_TELAS.md — correção de 4 regressões reportadas por designers

**Arquivos modificados:** `globals.md`, `references/HARNEES_TELAS.md`

#### Fixed

- **Library não subscrita (warning falso positivo):** o agente exibia o aviso "Library não subscrita" ao usuário antes de tentar a subscrição automática. A regra correta é executar silenciosamente o sentinel import (Seção 0, Passo 3 do HARNEES_TELAS.md) e só reportar erro se o próprio import falhar. Adicionado em `globals.md` (Nunca) e `HARNEES_TELAS.md` (Seção 0).
- **Spacer frames:** o agente criava frames vazios para adicionar espaçamento entre elementos em vez de usar `itemSpacing` (gap). Adicionada proibição explícita em `globals.md` (Figma Plugin API table + Nunca) e `HARNEES_TELAS.md` (Seções 1 e 4).
- **`clipsContent: true`:** a regra `clipsContent: false` existia apenas para "frames de zona ERP". Elevada para regra universal (todo frame, sem exceção) em `globals.md` e `HARNEES_TELAS.md`.
- **Fills hardcoded em elementos primários:** a regra de `importVariableByKeyAsync` + `setBoundVariableForPaint` estava limitada a "componentes custom". Estendida para qualquer frame ou primitivo — backgrounds de zonas, containers de layout, cards. Corrigido em `globals.md` e `HARNEES_TELAS.md` Seção 4.

---

## v3.21 (2026-09-20)

### Dispatcher + globals.md + cases/ — redução de 65–75% nos tokens por invocação

**Arquivos modificados:** `SKILL.md`  
**Arquivos criados:** `globals.md`, `cases/caso-1-2-tela-react.md`, `cases/caso-3-revisar.md`, `cases/caso-4-figma.md`, `cases/caso-5-construir.md`, `cases/caso-6-sync.md`, `cases/caso-7-componente.md`, `cases/caso-8-implementar.md`, `cases/caso-9-handoff.md`  
**Sub-skills atualizadas:** `ds-tela`, `ds-componente`, `ds-figma`, `ds-revisar`, `ds-sync`, `ds-handoff`, `ds-implementar`, `ds-construir`

#### Motivação

O `SKILL.md` original (726 linhas, 53 KB) era carregado integralmente em toda invocação de qualquer sub-skill. Um `/ds-tela` carregava as instruções do Caso 7, as regras do Caso 5, a tabela de Figma Plugin API e o changelog completo — nenhum deles relevante para gerar uma tela React. Cada invocação consumia ~746 linhas de contexto para usar no máximo 15% delas.

#### Changed

- **`SKILL.md`** reescrito como dispatcher puro (75 linhas): tabela de slash commands, fluxo de decisão, tabela de roteamento caso → arquivo, instrução de carregamento (`globals.md` + `cases/caso-N.md`). Sem conteúdo de caso inline.
- **8 sub-skills** (`ds-*/SKILL.md`): substituem `ler SKILL.md principal` por `ler globals.md` + `ler cases/caso-N.md`.

#### Added

- **`globals.md`** (123 linhas): invariantes compartilhados — papel/escopo, regras de library Figma (`searchPriority`, `blockedLibraries`, filtro `.[base]`), inventário de componentes compacto, URL do COMPONENTES.md no GitHub, tabela de arquivos de referência, tabela de erros da Figma Plugin API, regras críticas do/don't.
- **`cases/`** (8 arquivos, 428 linhas total): cada arquivo contém apenas os passos do caso correspondente — extração direta do SKILL.md anterior sem perda de conteúdo.

#### Ganho por invocação (linhas carregadas)

| Sub-skill | Antes | Depois | Redução |
|---|---|---|---|
| `/ds-tela` | 746 | 195 | 74% |
| `/ds-figma` | 746 | 190 | 75% |
| `/ds-componente` | 746 | 227 | 70% |
| `/ds-construir` | 746 | 258 | 65% |
| `olist-ds-specialist` (auto) | 726 | 314 (pior caso) | 57% |

---

## v3.20 (2026-09-09)

### Protocolo de Inicialização de Arquivo + Cover Rebrand Olist + Skill auto-contida para Caso 7

**Arquivos modificados:** `SKILL.md`, `references/HARNEES_TELAS.md`, `references/FIGMA_CONFIG.md`  
**Arquivo criado:** `references/METADATA_SCHEMA.md`

#### Added
- **Seção 0 — Protocolo de Inicialização de Arquivo** em `HARNEES_TELAS.md` (v1.6 → v2.0): 4 passos obrigatórios antes de qualquer frame — `create_new_file`, configuração das 3 páginas padrão, import de sentinels (Button + variável semântica), verificação via `get_libraries` + `get_variable_defs`
- **Layout oficial do cover** (referência `HeyN4w209HWh8rfpTDiwyf` node `10942:33207`): 1920×960px, fundo `#f2f0e8`, 5 campos dinâmicos com resolução automática — `{NOME DO USUÁRIO}` (primeiro nome do operador, CAIXA ALTA), `{nome do projeto}` (title case, máx 45 chars), `{unidade de negócio}` (detectado do contexto), `{status}` (default "Em exploração"), `{ano atual}` (YYYY). Pill "DESIGN TEAM" verde `#779e3d`, pill do designer dark navy `#001647` em x=590 y=150
- **`references/METADATA_SCHEMA.md`** (novo): schema completo do `NomeComponente.metadata.json` para o Caso 7 (`/ds-componente`) — elimina dependência do `CLAUDE.md` raiz do repositório `olist-ds`; skill passa a ser auto-contida para geração de componentes
- **Gate Obrigatório item [0]** em `HARNEES_TELAS.md`: "Protocolo de Inicialização (Seção 0) concluído — arquivo criado, páginas configuradas, sentinel importado, `get_libraries` e `get_variable_defs` passando?" — **BLOQUEANTE**
- **`FIGMA_CONFIG.md`** checklist: 2 novos itens — validação de `libraryKey` via `get_libraries` e confirmação de `get_variable_defs` pós-sentinel
- **`SKILL.md`** "Sempre Faça" item 14: executar Protocolo de Inicialização antes de qualquer `use_figma`
- **`SKILL.md`** "Nunca Faça" item 19: criar frames sem protocolo de inicialização concluído
- **`SKILL.md`** Caso 5 PRÉ-FLIGHT: `get_variable_defs` no arquivo DS confirma 3 coleções antes de criar tokens

#### Changed
- **Caso 4**: passo 8 (inicialização) adicionado; passos renumerados 9–11; fallback distingue "library inacessível" (PARAR) de "componente genuinamente ausente" (usar primitivos)
- **Caso 7** referência de schema: `CLAUDE.md` raiz → `references/METADATA_SCHEMA.md` + `decisions/technical/COMPONENTES_REACT.md`
- **`HARNEES_TELAS.md`** Passo 2 reescrito com spec visual completa do cover: tabela de campos dinâmicos, tabela de elementos, implementação com caminho primário (componente DS real) + fallback (primitivos com spec exata)

#### Fixed
- **Gap crítico silencioso 1**: `importComponentByKeyAsync` falhava sem erro em arquivos novos/sem library subscrita — resolvido por sentinel obrigatório no Passo 3 da Seção 0
- **Gap crítico silencioso 2**: `get_variable_defs` retornava vazio em arquivos novos, resultando em fills hardcoded em vez de tokens DS — resolvido pela verificação bloqueante no Passo 4

---

## v3.19 (2026-08-29)

### Convenções de layout ERP — definidas e registradas

**Arquivos modificados:** `references/TEMPLATES_PRODUTO.md`, `component-registry.json`, `SKILL.md`

#### Added
- **Frame raiz:** `padding 8px` em todos os lados + `fills #F1F0E8` + `gap 8px` entre Zona A e Container
- **Container (Zonas B–F):** `cornerRadius 12px`
- **Zona B:** `topLeftRadius 12` · `topRightRadius 12` · bottom 0
- **Zona F:** `bottomLeftRadius 12` · `bottomRightRadius 12` · top 0
- **`TableCellExtended`** adicionado ao `component-registry.json` — componentKey `8ba1fe2c9d32e56a058c3946e17142223784c557`, variantes `role × type`, props `header text#10193:5` e `cell text#10193:6`, dimensões confirmadas, usage pattern documentado
- **Regras 11–18** adicionadas ao "Nunca Faça" do `SKILL.md`: clipsContent em zonas (11), strokes em zonas (12), button big/medium em B e C (13), label visível no input search (14), menu erp stage=* (15), tabela com primitivos (16), omitir padding 8px (17), #fcfbf8 no frame raiz (18)

#### Changed
- **`menu-global`** no registry: `note` e `erpLayoutRule` atualizados com regra `Produto=ERP` obrigatória na Zona A e resize correto (304×752px)
- **`Table`** no registry: `note` reescrita — proíbe instanciação direta; redireciona para `TableCellExtended`; marca `head` e `simple cell` como sub-peças internas
- **`TEMPLATES_PRODUTO.md`:** tabela de Zonas ERP, bloco "Regras ERP" e JSON de Estrutura de Layout atualizados com padding, gap, fills, cornerRadius por zona e TableCellExtended
- **Botões nas Zonas B e C:** `size=small` definido como padrão obrigatório
- **Zona E sem Zona F:** recebe `bottomLeftRadius: 12` e `bottomRightRadius: 12`

#### Fixed
- Referência a `"menu erp"` removida do JSON de Estrutura de Layout → substituída por `"menu-global"` com componentKey e `Produto=ERP`
- `clipsContent: false` e `strokes: []` definidos como obrigatórios em todas as zonas (explicitados no checklist)

---

## v3.18 (2026-08-25)
- Arquivos da skill modificados: README.md, SKILL.md, component-registry.json, decisions/INDEX.md, decisions/ux-design/COMPONENTES_POR_ZONA.md, decisions/ux-design/ESPACAMENTO_LAYOUT.md, figma-config.json, references/COMPONENTES.md, references/HARNEES_TELAS.md, references/MAPA_FONTES.md, references/TEMPLATES_PRODUTO.md

## v3.17 (2026-08-23)
- **TOKEN_CATALOG.md criado:** catálogo completo de 1.194 tokens CSS com valores e Figma RGB 0–1 para uso direto na Plugin API. Deve ser regenerado com `npm run sync:skill` quando o CSS mudar.
- **component-registry.json:** 55 de 64 componentes com `variantsConfirmed: true` (antes: 17). Todas as propriedades Figma confirmadas via `get_metadata` com 25 URLs de página. Dois novos componentes adicionados: Drawer e Modal (WIP).
- **CORES.md reescrito:** nomes primitivos corrigidos (`--color-gray-gray-0`, não `--color-gray-0`); tokens semânticos (`--color-background-*`, `--color-text-*`, `--color-border-*`, `--color-shape-*`) adicionados como seção principal; nova seção "Uso em Figma Plugin API" com sintaxe correta de fills (RGB 0–1).
- **TOKENS.md (decisions/technical) reescrito:** hierarquia 3 camadas (Primitivo → Semântico → Componente), tabela "com repo vs sem repo", nomes corretos vs incorretos.
- **Correções de token em 6 arquivos:** `--font-weight-semibold` → `--font-weight-600` (alias não existe no CSS); cores primitivas corrigidas para nomes reais.
- **HARNEES_TELAS.md:** sintaxe Figma Plugin API documentada para fills, strokes e loadFontAsync.

## v3.16 (2026-08-22)
- **Caso 5 (`/ds-construir`):** novo caso de uso e slash command para criar ou evoluir componentes no Figma com arquitetura correta de tokens. Fluxo token-first: auditoria via `get_variable_defs`, decision tree base→theme→component, Gate 1 (plano de tokens para aprovação), construção com Auto Layout e bind de variáveis, Gate 2 (screenshot). Suporta modo NOVO (intenção textual) e modo EVOLUÇÃO (URL Figma). Termina no Figma — não gera código React.
- Pasta `.claude/skills/ds-construir/` criada com `SKILL.md` wrapper delegando ao Caso 5
- Caso 4 atualizado: nota de fallback no passo 9 referencia `/ds-construir` quando componente não existe no inventário
- Fluxo de Decisão e tabela de Slash Commands atualizados com `/ds-construir`

## v3.15 (2026-08-19)
- **Caso 7 (`/ds-componente`):** passa a gerar `NomeComponente.metadata.json` como sexto arquivo obrigatório (purpose/useWhen/doNotUseWhen/pairsWith/note/variants/states/slots/tokens/figma), com gate obrigatório de aprovação do usuário antes de código e docs
- Campo `componentKey` adicionado ao bloco `figma` do schema de metadata (identificador do componente publicado na library, diferente de `fileKey`/`nodeId`)
- `CLAUDE.md` raiz atualizado: seção "Estrutura de Cada Componente" e seção 9 "Saída Esperada"
- Regras críticas 13 ("Sempre Faça") e 10 ("Nunca Faça") adicionadas
- 10 componentes retroativos atualizados com `fileKey`/`componentKey` reais de `component-registry.json`

## v3.14 (2026-07-20)
- `/ds-sync`: inventário de componentes ressincronizado com a `design system (base)` — famílias Tabela, Gráfico (nova categoria "Data Visualization"), `Paginator`, `Badge`, `Sort`, `Reorder`, `Loading`, `Overlay`, `Cookie`, `Logout`, `Profile`, `Dashboard`, `List`, `Task List`, `Avatar`, `Card`
- "Text Area" renomeado para "Input Paragraph" (mesmo componente, nome real confirmado no Figma)
- Gap do `Paginator`/`Overlay` marcado como resolvido em `GOVERNANCA_TOKENS.md` — componentes já existem na library

## v3.13 (2026-07-04)
- Sincronização de versão (sem mudanças funcionais documentadas)

## v3.12 (2026-07-04)
- Sincronização de versão (sem mudanças funcionais documentadas)

## v3.11 (2026-07-04)
- Sincronização de versão (sem mudanças funcionais documentadas)

## v3.10 (2026-07-02)
- Sincronização de versão (sem mudanças funcionais documentadas)

## v3.9 (2026-07-02)
- Sincronização de versão (sem mudanças funcionais documentadas)

## v3.8 (2026-06-29)
- **Slash Commands:** 6 skills finas criadas em `.claude/skills/ds-*/` — `/ds-implementar`, `/ds-tela`, `/ds-figma`, `/ds-componente`, `/ds-revisar`, `/ds-sync` — cada uma delega ao caso correspondente da skill principal
- **Caso 8 (`/ds-implementar`):** novo fluxo para devs de BU converterem telas Figma em JSX tipado usando componentes DS, sem precisar conhecer o inventário de memória
- **Fluxo de Decisão:** roteamento explícito por slash command adicionado antes da detecção automática de intenção
- **`generate-wiki.mjs`:** seção "Como Usar" atualizada com tabela de slash commands
- **`package.json`:** `ship` corrigido para incluir `.storybook/`, `README.md` e `package.json` no `git add` _(npm run ship foi removido posteriormente; fluxo migrado para npm run release)_

## v3.7 (2026-06-25)
- **Fluxo unificado Figma → código + docs:** Caso 7 adicionado ao `SKILL.md` — implementação de componente a partir de URL do Figma executa em paralelo geração de código (5 arquivos — agora 6 desde v3.15, que adicionou metadata.json) e geração de frame de docs no Figma (demo · props · anatomia · acessibilidade)
- `CLAUDE.md` atualizado: passo 10 na seção "Geração de Componentes" e nota de redirecionamento para `olist-ds-specialist` Caso 7
- `decisions/technical/COMPONENTES_REACT.md` atualizado: seção "Documentação no Figma" adicionada
- Ramo "Criar componente" no Fluxo de Decisão expandido para cobrir o fluxo unificado

## v3.6 (2026-06-23)
- Arquivos da skill modificados: SKILL.md, CHANGELOG.md, README.md, SETUP.md, component-registry.json, decisions/CHANGELOG.md, decisions/INDEX.md, decisions/technical/ACESSIBILIDADE.md, decisions/technical/ASSETS_FIGMA.md, decisions/technical/COMPONENTES_REACT.md, decisions/technical/ICONES.md, decisions/technical/TOKENS.md, decisions/ux-design/ESPACAMENTO_LAYOUT.md, decisions/ux-design/FLUXO_PRD_FIGMA.md, decisions/ux-design/PRINCIPIOS.md, decisions/ux-design/TIPOGRAFIA.md, decisions/ux-design/UX_WRITING.md, figma-config.json, references/CHECKLIST_REVISAO.md, references/COMPONENTES.md, references/CORES.md, references/ESPACAMENTO.md, references/FIGMA_CONFIG.md, references/GLOSSARIO_PAPEIS_TEXTO.md, references/HARNEES_TELAS.md, references/MAPA_FONTES.md, references/PADROES.md, references/SDD_AVANCADO.md, references/SDD_PARA_TELA.md, references/TEMPLATES_PRODUTO.md, references/TIPOGRAFIA.md, references/UX_WRITING.md, references/VISAO_GERAL.md
- Outros arquivos: claude/skills/olist-ds-specialist/CHANGELOG.md

## v3.5 (2026-06-23)
- Arquivos da skill modificados: CHANGELOG.md, README.md, SETUP.md, SKILL.md, component-registry.json, decisions/CHANGELOG.md, decisions/INDEX.md, decisions/technical/ACESSIBILIDADE.md, decisions/technical/ASSETS_FIGMA.md, decisions/technical/COMPONENTES_REACT.md, decisions/technical/ICONES.md, decisions/technical/TOKENS.md, decisions/ux-design/ESPACAMENTO_LAYOUT.md, decisions/ux-design/FLUXO_PRD_FIGMA.md, decisions/ux-design/PRINCIPIOS.md, decisions/ux-design/TIPOGRAFIA.md, decisions/ux-design/UX_WRITING.md, figma-config.json, references/CHECKLIST_REVISAO.md, references/COMPONENTES.md, references/CORES.md, references/ESPACAMENTO.md, references/FIGMA_CONFIG.md, references/GLOSSARIO_PAPEIS_TEXTO.md, references/HARNEES_TELAS.md, references/MAPA_FONTES.md, references/PADROES.md, references/SDD_AVANCADO.md, references/SDD_PARA_TELA.md, references/TEMPLATES_PRODUTO.md, references/TIPOGRAFIA.md, references/UX_WRITING.md, references/VISAO_GERAL.md

## v3.4 (2026-06-23)
- Arquivos da skill modificados: 

## v3.3 (2026-06-23)
- Arquivos da skill modificados: README.md
- Decisões de design atualizadas: decisions/CHANGELOG.md
- Outros arquivos: claude/decisions/INDEX.md

## v3.2 (2026-06-15)
- **UX Writing:** `UX_WRITING.md` adicionado como referência de copy e tom de voz (fonte: skill CX Writing v2.0)
- Novo ramo no Fluxo de Decisão para "Criar ou revisar textos de UI"
- Seção 10 adicionada ao `CHECKLIST_REVISAO.md` com 18 itens de revisão de UX Writing
- Regra crítica 5 no `SKILL.md`: consultar `UX_WRITING.md` ao criar qualquer texto na UI
- `VISAO_GERAL.md` atualizado: 15 referências, nova entrada `UX_WRITING.md`, novo bloco de leitura para copy/UX Writing
- Protocolo de triagem obrigatório: componente → contexto → objetivo antes de qualquer copy
- 4 Pilares de Conteúdo como critério de validação (Conciso, Claro, Significativo, Dialógico)
- 12 tipos de texto mapeados com regras DO/DON'T, limites de caracteres e tokens visuais
- Diretrizes B2B (lojista) vs. B2C (consumidor) com linguagem e tom distintos
- Iniciativa de abrasileiramento documentada (sem hífen, termos técnicos contextualizados, sem termos internos externamente)
- Nomenclatura de produtos Olist (primeira menção + menções posteriores)
- Mapeamento SDD → tipo de texto para tradução de requisitos em copy
- `SKILL.md` atualizado para v3.2

## v3.1 (2026-06-05)
- **Harness:** `HARNEES_TELAS.md` adicionado como gate pré-construção obrigatório no fluxo Figma
- Gate com 6 itens binários — o Claude só avança para criação de frames se todos forem marcados
- Restrições de zona por template (ERP e Envios/Hub/Conta Digital): colunas "Pode conter" e "Não pode conter" para cada zona A–E
- Limites quantitativos por componente (ex: máx 1 `Button` primary por tela, máx 1 `Heading` por tela)
- Tabela de contextos válidos e proibidos por componente
- Harness de primitivos: define o que pode ser construído do zero e configuração obrigatória de cada primitivo
- Padrão de nomenclatura de layers obrigatório com formato e exemplos
- Estados mínimos obrigatórios por padrão de página (Tabela, Form, Dashboard, Detalhe, Empty State)
- Regras específicas para skeleton loading
- Formato padronizado para reportar conflitos com o harness (Seção 8)
- `SKILL.md` atualizado para v3.1: harness integrado no fluxo de decisão, tabela de referências e Caso 4

## v3.0 (2026-06-03)
- Remoção do workflow de plugin JSON intermediário — `use_figma` como canal único
- **AI Components** como library master com preferência absoluta sobre ERP components
- `libraryKeys` + `searchPriority` + `blockedLibraries` como fonte da verdade no figma-config.json
- TEMPLATES_PRODUTO.md adicionado (zonas de layout por produto: ERP, Envios, Hub, Conta Digital)
- Regras da Figma Plugin API documentadas (`layoutSizing`, `counterAxisAlignItems`, fonts, etc.)
- Caso de uso 5: componente não existe no inventário → construir com primitivos + documentar
- Caso de uso 6: sincronizar inventário de componentes

## v2.1 (2026-05-07)
- figma-config.example.json na skill (compartilhável)
- FIGMA_CONFIG.md como 12º arquivo de referência
- Instrução para ler figma-config.json antes do Figma MCP
- sync-skill.mjs v2.1
- generate-wiki.mjs criado

## v2.0 (2026-05-04)
- GLOSSARIO_PAPEIS_TEXTO.md (10 papéis de texto)
- SDD_AVANCADO.md (RNFs, DACI, Métricas, Rollout)
- Workflow faseado no Figma
- Sistema de ícones centralizado
- sync-skill.mjs para auto-geração
- validate-icon-migration.mjs

## v1.0
- Versão inicial da skill
- 8 arquivos de referência

---

*Gerado automaticamente em 2026-12-08 por `generate-wiki.mjs`. Não edite manualmente.*
