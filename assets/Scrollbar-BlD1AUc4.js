import{i as e}from"./preload-helper-CxWOkEOm.js";import{a as t,c as n,l as r,r as i,x as a}from"./blocks-CjPgU4qw.js";import{t as o}from"./jsx-runtime-CvrI17ha.js";import{t as s}from"./mdx-react-shim-CJfu-y_o.js";import{AmbosOsEixos as c,Horizontal as l,Vertical as u,n as d,t as f}from"./Scrollbar.stories-CEW2-Rc9.js";function p(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...a(),...e.components};return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(n,{of:f}),`
`,(0,h.jsx)(r.h1,{id:`scrollbar`,children:`Scrollbar`}),`
`,(0,h.jsx)(r.p,{children:`Contêiner de rolagem com barra estilizada nos tokens do DS, para áreas com conteúdo maior que o espaço disponível.`}),`
`,(0,h.jsx)(r.h2,{id:`import`,children:`Import`}),`
`,(0,h.jsx)(r.pre,{children:(0,h.jsx)(r.code,{className:`language-tsx`,children:`import { Scrollbar } from '@pedrohenriquevalentim/olist-ds';
`})}),`
`,(0,h.jsx)(r.h2,{id:`uso-básico`,children:`Uso básico`}),`
`,(0,h.jsxs)(r.p,{children:[`Defina a altura (ou largura) da área e informe o `,(0,h.jsx)(r.code,{children:`aria-label`}),`.`]}),`
`,(0,h.jsx)(r.pre,{children:(0,h.jsx)(r.code,{className:`language-tsx`,children:`<Scrollbar aria-label="Pedidos recentes" style={{ height: '15rem' }}>
  <MeuConteudo />
</Scrollbar>
`})}),`
`,(0,h.jsx)(r.h2,{id:`playground`,children:`Playground`}),`
`,(0,h.jsx)(i,{of:u}),`
`,(0,h.jsx)(t,{of:u}),`
`,(0,h.jsx)(r.h2,{id:`horizontal`,children:`Horizontal`}),`
`,(0,h.jsx)(i,{of:l}),`
`,(0,h.jsx)(r.h2,{id:`ambos-os-eixos`,children:`Ambos os eixos`}),`
`,(0,h.jsx)(i,{of:c}),`
`,(0,h.jsx)(r.h2,{id:`quando-usar`,children:`Quando usar`}),`
`,(0,h.jsxs)(r.ul,{children:[`
`,(0,h.jsx)(r.li,{children:`Região com altura ou largura limitada e conteúdo que rola (listas, painéis, tabelas).`}),`
`,(0,h.jsx)(r.li,{children:`Rolagem vertical, horizontal ou nos dois eixos.`}),`
`]}),`
`,(0,h.jsx)(r.h2,{id:`quando-não-usar`,children:`Quando não usar`}),`
`,(0,h.jsxs)(r.ul,{children:[`
`,(0,h.jsx)(r.li,{children:`Rolagem da página inteira: use a barra nativa do navegador.`}),`
`,(0,h.jsx)(r.li,{children:`Muitos registros: use Pagination.`}),`
`]}),`
`,(0,h.jsx)(r.h2,{id:`comportamento-e-acessibilidade`,children:`Comportamento e acessibilidade`}),`
`,(0,h.jsxs)(r.ul,{children:[`
`,(0,h.jsxs)(r.li,{children:[`Wrapper sobre `,(0,h.jsx)(r.code,{children:`overflow`}),` nativo, sem biblioteca. A área tem `,(0,h.jsx)(r.code,{children:`role="region"`}),` e `,(0,h.jsx)(r.code,{children:`tabIndex={0}`}),`, então o teclado rola o conteúdo (setas, Page Up/Down).`]}),`
`,(0,h.jsxs)(r.li,{children:[(0,h.jsx)(r.code,{children:`aria-label`}),` é obrigatório e nomeia a região para leitores de tela.`]}),`
`,(0,h.jsxs)(r.li,{children:[`Estados da barra: enabled, hover e pressed, via tokens `,(0,h.jsx)(r.code,{children:`scrollbar-color-*`}),`.`]}),`
`,(0,h.jsxs)(r.li,{children:[`A estilização usa `,(0,h.jsx)(r.code,{children:`::-webkit-scrollbar`}),` e `,(0,h.jsx)(r.code,{children:`scrollbar-color`}),`. Em navegadores sem suporte, a barra nativa continua funcional.`]}),`
`]})]})}function m(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,h.jsx)(t,{...e,children:(0,h.jsx)(p,{...e})}):p(e)}var h;e((()=>{h=o(),s(),r(),d()}))();export{m as default};