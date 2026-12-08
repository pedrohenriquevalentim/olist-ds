import{i as e}from"./preload-helper-CxWOkEOm.js";import{a as t,c as n,l as r,r as i,x as a}from"./blocks-CjPgU4qw.js";import{t as o}from"./jsx-runtime-CvrI17ha.js";import{t as s}from"./mdx-react-shim-CJfu-y_o.js";import{ComPainelCentralizado as c,Sozinho as l,n as u,t as d}from"./Overlay.stories-DJcwrzS3.js";function f(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...a(),...e.components};return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(n,{of:d}),`
`,(0,m.jsx)(r.h1,{id:`overlay`,children:`Overlay`}),`
`,(0,m.jsx)(r.p,{children:`Camada translúcida que cobre a tela atrás de um conteúdo modal, escurecendo o fundo e isolando a interação.`}),`
`,(0,m.jsx)(r.h2,{id:`import`,children:`Import`}),`
`,(0,m.jsx)(r.pre,{children:(0,m.jsx)(r.code,{className:`language-tsx`,children:`import { Overlay } from '@pedrohenriquevalentim/olist-ds';
`})}),`
`,(0,m.jsx)(r.h2,{id:`uso-básico`,children:`Uso básico`}),`
`,(0,m.jsx)(r.pre,{children:(0,m.jsx)(r.code,{className:`language-tsx`,children:`<Overlay onClick={onClose}>
  <MeuPainel />
</Overlay>
`})}),`
`,(0,m.jsx)(r.h2,{id:`playground`,children:`Playground`}),`
`,(0,m.jsx)(i,{of:l}),`
`,(0,m.jsx)(t,{of:l}),`
`,(0,m.jsx)(r.h2,{id:`com-painel-centralizado`,children:`Com painel centralizado`}),`
`,(0,m.jsxs)(r.p,{children:[`Os filhos são centralizados por padrão. Use `,(0,m.jsx)(r.code,{children:`className`}),` para ajustar o alinhamento (por exemplo, painel encostado à direita).`]}),`
`,(0,m.jsx)(i,{of:c}),`
`,(0,m.jsx)(r.h2,{id:`quando-usar`,children:`Quando usar`}),`
`,(0,m.jsxs)(r.ul,{children:[`
`,(0,m.jsx)(r.li,{children:`Atrás de Drawer, Modal ou AlertDialog, para destacar o conteúdo em primeiro plano.`}),`
`,(0,m.jsx)(r.li,{children:`Para bloquear a interação com a página enquanto uma decisão ou tarefa está aberta.`}),`
`]}),`
`,(0,m.jsx)(r.h2,{id:`quando-não-usar`,children:`Quando não usar`}),`
`,(0,m.jsxs)(r.ul,{children:[`
`,(0,m.jsx)(r.li,{children:`Conteúdo que não bloqueia a página (tooltip, popover, menu).`}),`
`,(0,m.jsxs)(r.li,{children:[`Para esmaecer um item desabilitado: use o estado `,(0,m.jsx)(r.code,{children:`disabled`}),` do próprio componente.`]}),`
`]}),`
`,(0,m.jsx)(r.h2,{id:`comportamento-e-acessibilidade`,children:`Comportamento e acessibilidade`}),`
`,(0,m.jsxs)(r.ul,{children:[`
`,(0,m.jsxs)(r.li,{children:[`É apenas a camada visual: não gerencia foco, scroll nem `,(0,m.jsx)(r.code,{children:`Escape`}),`, que ficam com o componente modal que a usa.`]}),`
`,(0,m.jsxs)(r.li,{children:[`A camada de fundo é decorativa e tem `,(0,m.jsx)(r.code,{children:`aria-hidden="true"`}),`; os filhos ficam fora dela e continuam acessíveis.`]}),`
`,(0,m.jsxs)(r.li,{children:[(0,m.jsx)(r.code,{children:`onClick`}),` dispara só ao clicar no fundo, nunca nos filhos. O AlertDialog não deve usar isso, pois exige uma decisão.`]}),`
`,(0,m.jsxs)(r.li,{children:[`Usa o token `,(0,m.jsx)(r.code,{children:`overlay-color-default`}),` e `,(0,m.jsx)(r.code,{children:`z-index`}),` 1000 (não há token de camada).`]}),`
`]})]})}function p(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,m.jsx)(t,{...e,children:(0,m.jsx)(f,{...e})}):f(e)}var m;e((()=>{m=o(),s(),r(),u()}))();export{p as default};