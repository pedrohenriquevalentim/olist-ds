import{i as e}from"./preload-helper-CxWOkEOm.js";import{a as t,c as n,l as r,n as i,r as a,x as o}from"./blocks-CjPgU4qw.js";import{t as s}from"./jsx-runtime-CvrI17ha.js";import{t as c}from"./mdx-react-shim-CJfu-y_o.js";import{Estados as l,NaoControlado as u,Playground as d,n as f,t as p}from"./InputSearch.stories-CzwLG_cM.js";function m(e){let r={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...o(),...e.components};return(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(n,{of:p}),`
`,(0,g.jsx)(r.h1,{id:`inputsearch`,children:`InputSearch`}),`
`,(0,g.jsx)(r.p,{children:`Campo de busca com borda pill e botão ícone de ação.`}),`
`,(0,g.jsx)(r.h2,{id:`import`,children:`Import`}),`
`,(0,g.jsx)(r.pre,{children:(0,g.jsx)(r.code,{className:`language-tsx`,children:`import { InputSearch } from '@pedrohenriquevalentim/olist-ds';
`})}),`
`,(0,g.jsx)(r.h2,{id:`uso-básico`,children:`Uso básico`}),`
`,(0,g.jsx)(r.pre,{children:(0,g.jsx)(r.code,{className:`language-tsx`,children:`const [value, setValue] = useState('');

<InputSearch
  label="Pesquisar pedido"
  placeholder="Digite o número do pedido"
  value={value}
  onChange={setValue}
  onSearch={() => console.log('buscar:', value)}
/>
`})}),`
`,(0,g.jsx)(r.h2,{id:`controlado-ou-não-controlado`,children:`Controlado ou não controlado`}),`
`,(0,g.jsxs)(r.p,{children:[`Passe `,(0,g.jsx)(r.code,{children:`value`}),` e `,(0,g.jsx)(r.code,{children:`onChange`}),` para controlar o campo; sem `,(0,g.jsx)(r.code,{children:`value`}),`, o componente guarda o próprio estado (use `,(0,g.jsx)(r.code,{children:`defaultValue`}),` para o valor inicial). Escape limpa o campo e devolve o foco ao input. O contêiner tem `,(0,g.jsx)(r.code,{children:`role="search"`}),` e os atributos nativos de input (`,(0,g.jsx)(r.code,{children:`name`}),`, `,(0,g.jsx)(r.code,{children:`autoFocus`}),`, `,(0,g.jsx)(r.code,{children:`onFocus`}),`...) são repassados.`]}),`
`,(0,g.jsx)(a,{of:u}),`
`,(0,g.jsx)(r.h2,{id:`playground`,children:`Playground`}),`
`,(0,g.jsx)(a,{of:d}),`
`,(0,g.jsx)(t,{of:d}),`
`,(0,g.jsx)(r.h2,{id:`estados`,children:`Estados`}),`
`,(0,g.jsx)(r.p,{children:`Enabled, preenchido, com suporte e disabled.`}),`
`,(0,g.jsx)(a,{of:l}),`
`,(0,g.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,g.jsx)(i,{of:p})]})}function h(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,g.jsx)(t,{...e,children:(0,g.jsx)(m,{...e})}):m(e)}var g;e((()=>{g=s(),c(),r(),f()}))();export{h as default};