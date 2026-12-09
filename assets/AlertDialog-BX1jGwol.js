import{i as e}from"./preload-helper-CxWOkEOm.js";import{a as t,c as n,l as r,r as i,x as a}from"./blocks-BPG5OKT9.js";import{t as o}from"./jsx-runtime-CvrI17ha.js";import{t as s}from"./mdx-react-shim-8fThL6ul.js";import{Default as c,Destrutivo as l,SemDescricao as u,n as d,t as f}from"./AlertDialog.stories-C3LiUpHS.js";function p(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...a(),...e.components};return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(n,{of:f}),`
`,(0,h.jsx)(r.h1,{id:`alertdialog`,children:`AlertDialog`}),`
`,(0,h.jsx)(r.p,{children:`Janela modal curta que interrompe o fluxo para pedir uma confirmação ou decisão, geralmente antes de uma ação irreversível.`}),`
`,(0,h.jsx)(r.h2,{id:`import`,children:`Import`}),`
`,(0,h.jsx)(r.pre,{children:(0,h.jsx)(r.code,{className:`language-tsx`,children:`import { AlertDialog } from '@pedrohenriquevalentim/olist-ds';
`})}),`
`,(0,h.jsx)(r.h2,{id:`uso-básico`,children:`Uso básico`}),`
`,(0,h.jsx)(r.pre,{children:(0,h.jsx)(r.code,{className:`language-tsx`,children:`<AlertDialog
  open={open}
  title="Descartar alterações?"
  description="As alterações não salvas serão perdidas."
  confirmLabel="Descartar"
  onCancel={() => setOpen(false)}
  onConfirm={handleDiscard}
/>
`})}),`
`,(0,h.jsx)(r.h2,{id:`playground`,children:`Playground`}),`
`,(0,h.jsx)(i,{of:c}),`
`,(0,h.jsx)(t,{of:c}),`
`,(0,h.jsx)(r.h2,{id:`destrutivo`,children:`Destrutivo`}),`
`,(0,h.jsxs)(r.p,{children:[`Com `,(0,h.jsx)(r.code,{children:`type="destructive"`}),`, apenas o botão de confirmação muda para `,(0,h.jsx)(r.code,{children:`intent="danger"`}),`. O diálogo em si não muda de cor.`]}),`
`,(0,h.jsx)(i,{of:l}),`
`,(0,h.jsx)(r.h2,{id:`sem-descrição`,children:`Sem descrição`}),`
`,(0,h.jsx)(i,{of:u}),`
`,(0,h.jsx)(r.h2,{id:`comportamento-e-acessibilidade`,children:`Comportamento e acessibilidade`}),`
`,(0,h.jsxs)(r.ul,{children:[`
`,(0,h.jsxs)(r.li,{children:[`Usa `,(0,h.jsx)(r.code,{children:`role="alertdialog"`}),` e `,(0,h.jsx)(r.code,{children:`aria-modal="true"`}),`, com `,(0,h.jsx)(r.code,{children:`aria-labelledby`}),` e `,(0,h.jsx)(r.code,{children:`aria-describedby`}),` ligados ao título e à descrição.`]}),`
`,(0,h.jsx)(r.li,{children:`O foco inicial vai para o botão cancelar (ação segura), nunca para o destrutivo.`}),`
`,(0,h.jsxs)(r.li,{children:[`O foco fica preso no diálogo: `,(0,h.jsx)(r.code,{children:`Tab`}),` e `,(0,h.jsx)(r.code,{children:`Shift+Tab`}),` circulam entre os botões.`]}),`
`,(0,h.jsxs)(r.li,{children:[(0,h.jsx)(r.code,{children:`Escape`}),` chama `,(0,h.jsx)(r.code,{children:`onCancel`}),`. Clicar no backdrop não fecha, pois a decisão é obrigatória.`]}),`
`,(0,h.jsx)(r.li,{children:`Ao fechar, o foco volta ao elemento que abriu o diálogo e o scroll do body é restaurado.`}),`
`,(0,h.jsxs)(r.li,{children:[`Renderiza em um portal no `,(0,h.jsx)(r.code,{children:`document.body`}),`.`]}),`
`]}),`
`,(0,h.jsx)(r.h2,{id:`largura`,children:`Largura`}),`
`,(0,h.jsxs)(r.p,{children:[`O design pede 480px. Não existe token dessa medida, então a largura máxima é composta por tokens existentes (3 x `,(0,h.jsx)(r.code,{children:`shape-size-x20-160px`}),`), com mínimo em `,(0,h.jsx)(r.code,{children:`alert-dialog-size-min-width`}),`.`]}),`
`,(0,h.jsx)(r.h2,{id:`quando-usar`,children:`Quando usar`}),`
`,(0,h.jsxs)(r.ul,{children:[`
`,(0,h.jsx)(r.li,{children:`Confirmar ações destrutivas ou irreversíveis (excluir, descartar).`}),`
`,(0,h.jsx)(r.li,{children:`Avisar de perda de dados não salvos.`}),`
`]}),`
`,(0,h.jsx)(r.h2,{id:`quando-não-usar`,children:`Quando não usar`}),`
`,(0,h.jsxs)(r.ul,{children:[`
`,(0,h.jsx)(r.li,{children:`Mensagens informativas: use Toast ou Alert Bar.`}),`
`,(0,h.jsx)(r.li,{children:`Formulários ou conteúdo extenso: use Modal ou Drawer.`}),`
`]})]})}function m(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,h.jsx)(t,{...e,children:(0,h.jsx)(p,{...e})}):p(e)}var h;e((()=>{h=o(),s(),r(),d()}))();export{m as default};