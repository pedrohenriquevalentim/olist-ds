# Protótipos interativos com componentes reais

**Para quem:** qualquer pessoa que use a skill **sem ter o repositório `olist-ds` instalado**. Os componentes e organismos em React vivem no repositório público do GitHub; este guia mostra como consultá-los e rodar um protótipo com o código real, não com cópias desenhadas.

- Repositório: `https://github.com/pedrohenriquevalentim/olist-ds` (público, branch `main`)
- Componentes: `src/components/<Nome>/` · Organismos: `src/organisms/<Nome>/`
- Lista de nomes, props e variantes: `references/COMPONENTES.md` (auto-gerado, sempre em sincronia com o código)

## 1. Consultar o código sem clonar

Use o arquivo bruto do GitHub. Troque `<Nome>` pelo componente:

```
https://raw.githubusercontent.com/pedrohenriquevalentim/olist-ds/main/src/components/<Nome>/<Nome>.tsx
https://raw.githubusercontent.com/pedrohenriquevalentim/olist-ds/main/src/components/<Nome>/<Nome>.module.css
https://raw.githubusercontent.com/pedrohenriquevalentim/olist-ds/main/src/components/<Nome>/<Nome>.stories.tsx
https://raw.githubusercontent.com/pedrohenriquevalentim/olist-ds/main/src/components/<Nome>/<Nome>.metadata.json
```

Para organismos, troque `components` por `organisms`. O `.metadata.json` diz quando usar e quando **não** usar o componente; as stories mostram exemplos de uso. Com a CLI do GitHub: `gh api repos/pedrohenriquevalentim/olist-ds/contents/src/components/<Nome>`.

## 2. Montar um protótipo rodando (recomendado)

O script `scripts/fetch-ds.mjs` desta skill baixa os componentes pedidos **e as dependências deles** (por exemplo, `NoticeBar` traz `AlertBar`, `ButtonIcon` e `Icon`), mais os tokens CSS. Só precisa de Node 18+ e internet; não precisa de token.

```bash
# 1. copie o template para a pasta do protótipo
cp -R <pasta-da-skill>/templates/prototipo-vite meu-prototipo
cd meu-prototipo && npm install

# 2. baixe os componentes que o protótipo usa (veja a lista com --list)
node <pasta-da-skill>/scripts/fetch-ds.mjs --list
node <pasta-da-skill>/scripts/fetch-ds.mjs src/ds Button InputText Table NoticeBar EmptyState

# 3. rode
npm run dev
```

No código do protótipo:

```tsx
import './ds/generated/variables.css';                  // tokens (uma vez, no main.tsx)
import { Button } from './ds/components/Button';
import { NoticeBar } from './ds/organisms/NoticeBar';
```

O que o script entrega, sempre com a estrutura de pastas do repo (por isso os imports relativos e o `@import` dos CSS Modules funcionam sem edição): `components/`, `organisms/`, `generated/variables.css` e `css-modules.d.ts`. Testes, stories e mdx não são baixados (use `--with-meta` para trazer os `.metadata.json`).

Opções: `--ref <branch-ou-tag>` para outra versão do código (por padrão `main`) e `--from <pasta>` para ler de um clone local.

## 3. Regras para protótipos

- **Use só o que existe** em `COMPONENTES.md`. Se faltar componente, sinalize a lacuna; não recrie o componente à mão.
- **Organismos** (`NoticeBar`, `EmptyState`, `ContentCard`, `FloatingActionBar`): respeite as zonas de `ORGANISMOS.md`. Os demais ainda não existem em React.
- **Sem valor hardcoded:** cores, espaçamentos e fontes via `var(--token)` (os tokens estão em `generated/variables.css`; catálogo em `TOKEN_CATALOG.md`). Unidades em rem.
- **Ícones** só com `<Icon name="..." />` do próprio DS.
- **Fonte:** o template já carrega Plus Jakarta Sans pelo Google Fonts.
- **Tipografia:** use os papéis semânticos (`--text-heading-h1…h6`, `--text-paragraph-*`, `--text-description-*`); não copie o tamanho em px.
- Protótipo é descartável: se ele virar componente do DS, siga o fluxo de criação do repositório (Caso 7).

## 4. Quem tem o repositório clonado

No clone, os protótipos ficam em `prototypes/<nome>/` (pasta ignorada pelo git) e importam direto de `src/` por caminho relativo. Não é preciso rodar o `fetch-ds.mjs`.

## 5. Se o GitHub estiver inacessível

O instalador `@pedrohenriquevalentim/olist-ds` está no GitHub Packages e exige token de leitura (`.npmrc` com `//npm.pkg.github.com/:_authToken`); só use essa via se o time já forneceu o token. O snapshot dos tokens fica também em `references/variables.css` (cópia de `src/generated/variables.css` gerada no build da skill).
