import{i as e}from"./preload-helper-CxWOkEOm.js";import{a as t,c as n,l as r,r as i,x as a}from"./blocks-BPG5OKT9.js";import{t as o}from"./jsx-runtime-CvrI17ha.js";import{t as s}from"./mdx-react-shim-8fThL6ul.js";import{ComAcoes as c,ConteudoLongo as l,Simples as u,n as d,t as f}from"./Modal.stories-CxOdOHZG.js";function p(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...a(),...e.components};return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(n,{of:f}),`
`,(0,h.jsx)(r.h1,{id:`modal`,children:`Modal`}),`
`,(0,h.jsx)(r.p,{children:`Janela centralizada que interrompe o fluxo para uma tarefa curta ou formulário, escurecendo o resto da tela.`}),`
`,(0,h.jsx)(r.h2,{id:`import`,children:`Import`}),`
`,(0,h.jsx)(r.pre,{children:(0,h.jsx)(r.code,{className:`language-tsx`,children:`import { Modal } from '@pedrohenriquevalentim/olist-ds';
`})}),`
`,(0,h.jsx)(r.h2,{id:`uso-básico`,children:`Uso básico`}),`
`,(0,h.jsx)(r.pre,{children:(0,h.jsx)(r.code,{className:`language-tsx`,children:`<Modal
  open={open}
  title="Editar contato"
  onClose={() => setOpen(false)}
  actions={<Button onClick={salvar}>Salvar</Button>}
>
  Conteúdo livre
</Modal>
`})}),`
`,(0,h.jsx)(r.h2,{id:`playground`,children:`Playground`}),`
`,(0,h.jsx)(i,{of:u}),`
`,(0,h.jsx)(t,{of:u}),`
`,(0,h.jsx)(r.h2,{id:`com-ações`,children:`Com ações`}),`
`,(0,h.jsxs)(r.p,{children:[`O slot `,(0,h.jsx)(r.code,{children:`actions`}),` fica no rodapé, alinhado ao fim.`]}),`
`,(0,h.jsx)(i,{of:c}),`
`,(0,h.jsx)(r.h2,{id:`conteúdo-longo`,children:`Conteúdo longo`}),`
`,(0,h.jsxs)(r.p,{children:[`O corpo (`,(0,h.jsx)(r.code,{children:`children`}),`) rola internamente; título e ações permanecem visíveis.`]}),`
`,(0,h.jsx)(i,{of:l}),`
`,(0,h.jsx)(r.h2,{id:`quando-usar-outro-componente`,children:`Quando usar outro componente`}),`
`,(0,h.jsxs)(r.ul,{children:[`
`,(0,h.jsxs)(r.li,{children:[`Confirmação de ação destrutiva: use `,(0,h.jsx)(r.code,{children:`AlertDialog`}),`.`]}),`
`,(0,h.jsxs)(r.li,{children:[`Conteúdo longo ou que precisa da página visível ao fundo: use `,(0,h.jsx)(r.code,{children:`Drawer`}),`.`]}),`
`,(0,h.jsxs)(r.li,{children:[`Aviso passageiro: use `,(0,h.jsx)(r.code,{children:`Toast`}),` ou Alert Bar.`]}),`
`]}),`
`,(0,h.jsx)(r.h2,{id:`largura`,children:`Largura`}),`
`,(0,h.jsxs)(r.p,{children:[`O design define 480px de largura máxima, composta por tokens de tamanho (3 x 160px). O mínimo vem de `,(0,h.jsx)(r.code,{children:`--modal-size-min-width`}),` (280px) e cede ao espaço disponível em telas muito estreitas.`]}),`
`,(0,h.jsx)(r.h2,{id:`acessibilidade`,children:`Acessibilidade`}),`
`,(0,h.jsxs)(r.ul,{children:[`
`,(0,h.jsxs)(r.li,{children:[(0,h.jsx)(r.code,{children:`role="dialog"`}),` com `,(0,h.jsx)(r.code,{children:`aria-modal="true"`}),` e `,(0,h.jsx)(r.code,{children:`aria-labelledby`}),` apontando para o título.`]}),`
`,(0,h.jsx)(r.li,{children:`Foco inicial no botão fechar; Tab e Shift+Tab ficam presos na janela.`}),`
`,(0,h.jsxs)(r.li,{children:[(0,h.jsx)(r.code,{children:`Escape`}),`, o botão fechar e o clique no fundo chamam `,(0,h.jsx)(r.code,{children:`onClose`}),`.`]}),`
`,(0,h.jsx)(r.li,{children:`O scroll do body é travado enquanto aberto e o foco volta ao elemento que abriu.`}),`
`]})]})}function m(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,h.jsx)(t,{...e,children:(0,h.jsx)(p,{...e})}):p(e)}var h;e((()=>{h=o(),s(),r(),d()}))();export{m as default};