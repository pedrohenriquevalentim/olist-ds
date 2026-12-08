import{i as e}from"./preload-helper-CxWOkEOm.js";import{a as t,c as n,l as r,r as i,x as a}from"./blocks-CjPgU4qw.js";import{t as o}from"./jsx-runtime-CvrI17ha.js";import{t as s}from"./mdx-react-shim-CJfu-y_o.js";import{ComAcoes as c,ConteudoLongo as l,Media as u,Simple as d,n as f,t as p}from"./Drawer.stories-yEL_8xi2.js";function m(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...a(),...e.components};return(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(n,{of:p}),`
`,(0,g.jsx)(r.h1,{id:`drawer`,children:`Drawer`}),`
`,(0,g.jsx)(r.p,{children:`Painel lateral que abre pela direita sobre a página para mostrar detalhes, filtros ou um formulário curto sem sair do contexto atual.`}),`
`,(0,g.jsx)(r.h2,{id:`import`,children:`Import`}),`
`,(0,g.jsx)(r.pre,{children:(0,g.jsx)(r.code,{className:`language-tsx`,children:`import { Drawer } from '@pedrohenriquevalentim/olist-ds';
`})}),`
`,(0,g.jsx)(r.h2,{id:`uso-básico`,children:`Uso básico`}),`
`,(0,g.jsx)(r.pre,{children:(0,g.jsx)(r.code,{className:`language-tsx`,children:`<Drawer
  open={open}
  title="Detalhes do pedido"
  subtitle="Pedido #1234"
  onClose={() => setOpen(false)}
  actions={<Button onClick={salvar}>Salvar</Button>}
>
  Conteúdo livre
</Drawer>
`})}),`
`,(0,g.jsx)(r.h2,{id:`playground`,children:`Playground`}),`
`,(0,g.jsx)(i,{of:d}),`
`,(0,g.jsx)(t,{of:d}),`
`,(0,g.jsx)(r.h2,{id:`com-mídia`,children:`Com mídia`}),`
`,(0,g.jsxs)(r.p,{children:[`Com `,(0,g.jsx)(r.code,{children:`content="media"`}),`, a prop `,(0,g.jsx)(r.code,{children:`media`}),` ocupa uma área de 400px de altura no topo e o botão fechar flutua sobre ela. Na variante `,(0,g.jsx)(r.code,{children:`simple`}),`, a prop `,(0,g.jsx)(r.code,{children:`media`}),` é ignorada e o topo reserva 80px para o botão fechar.`]}),`
`,(0,g.jsx)(i,{of:u}),`
`,(0,g.jsx)(r.h2,{id:`com-ações`,children:`Com ações`}),`
`,(0,g.jsxs)(r.p,{children:[`O slot `,(0,g.jsx)(r.code,{children:`actions`}),` fica no rodapé, alinhado ao fim.`]}),`
`,(0,g.jsx)(i,{of:c}),`
`,(0,g.jsx)(r.h2,{id:`conteúdo-longo`,children:`Conteúdo longo`}),`
`,(0,g.jsxs)(r.p,{children:[`O corpo (`,(0,g.jsx)(r.code,{children:`children`}),`) rola internamente; título e ações permanecem visíveis.`]}),`
`,(0,g.jsx)(i,{of:l}),`
`,(0,g.jsx)(r.h2,{id:`largura`,children:`Largura`}),`
`,(0,g.jsxs)(r.p,{children:[`O design define 400px de largura, igual a `,(0,g.jsx)(r.code,{children:`--drawer-size-min-width`}),` (25rem). Não existe token de largura máxima, então o painel usa 100% limitado por esse mesmo token e, em telas mais estreitas que 25rem, cede para 100vw.`]}),`
`,(0,g.jsx)(r.h2,{id:`acessibilidade`,children:`Acessibilidade`}),`
`,(0,g.jsxs)(r.ul,{children:[`
`,(0,g.jsxs)(r.li,{children:[(0,g.jsx)(r.code,{children:`role="dialog"`}),` com `,(0,g.jsx)(r.code,{children:`aria-modal="true"`}),`, `,(0,g.jsx)(r.code,{children:`aria-labelledby`}),` (título) e `,(0,g.jsx)(r.code,{children:`aria-describedby`}),` (apenas com `,(0,g.jsx)(r.code,{children:`subtitle`}),`).`]}),`
`,(0,g.jsx)(r.li,{children:`Foco inicial no botão fechar; Tab e Shift+Tab ficam presos no painel.`}),`
`,(0,g.jsxs)(r.li,{children:[(0,g.jsx)(r.code,{children:`Escape`}),`, o botão fechar e o clique no fundo chamam `,(0,g.jsx)(r.code,{children:`onClose`}),`.`]}),`
`,(0,g.jsx)(r.li,{children:`O scroll do body é travado enquanto aberto e o foco volta ao elemento que abriu.`}),`
`,(0,g.jsx)(r.li,{children:`Diferente do AlertDialog, clicar no fundo fecha: o Drawer não exige uma decisão.`}),`
`]})]})}function h(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,g.jsx)(t,{...e,children:(0,g.jsx)(m,{...e})}):m(e)}var g;e((()=>{g=o(),s(),r(),f()}))();export{h as default};