import{i as e}from"./preload-helper-CxWOkEOm.js";import{a as t,c as n,l as r,n as i,r as a,x as o}from"./blocks-BPG5OKT9.js";import{t as s}from"./jsx-runtime-CvrI17ha.js";import{t as c}from"./mdx-react-shim-8fThL6ul.js";import{Estados as l,GrupoSelecionarTodos as u,Playground as d,Tamanhos as f,n as p,t as m}from"./Checkbox.stories-DR6H6PdP.js";function h(e){let r={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...o(),...e.components};return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(n,{of:m}),`
`,(0,_.jsx)(r.h1,{id:`checkbox`,children:`Checkbox`}),`
`,(0,_.jsx)(r.p,{children:`Controle de seleção binária ou indeterminada. Use para permitir que o usuário marque ou desmarque uma opção de forma independente.`}),`
`,(0,_.jsx)(r.h2,{id:`import`,children:`Import`}),`
`,(0,_.jsx)(r.pre,{children:(0,_.jsx)(r.code,{className:`language-tsx`,children:`import { Checkbox } from '@pedrohenriquevalentim/olist-ds';
`})}),`
`,(0,_.jsx)(r.h2,{id:`uso-básico`,children:`Uso básico`}),`
`,(0,_.jsx)(r.pre,{children:(0,_.jsx)(r.code,{className:`language-tsx`,children:`const [checked, setChecked] = useState(false);

<Checkbox
  label="Aceitar termos de uso"
  checked={checked}
  onChange={(e) => setChecked(e.target.checked)}
/>

{/* Estado indeterminado — para "Selecionar todos" parcial */}
<Checkbox
  label="Selecionar todos"
  checked={false}
  isIndeterminate
  onChange={toggleTodos}
/>
`})}),`
`,(0,_.jsx)(r.h2,{id:`playground`,children:`Playground`}),`
`,(0,_.jsx)(a,{of:d}),`
`,(0,_.jsx)(t,{of:d}),`
`,(0,_.jsx)(r.h2,{id:`estados`,children:`Estados`}),`
`,(0,_.jsx)(r.p,{children:`Enabled × (unchecked, checked, indeterminate) e disabled × (unchecked, checked, indeterminate).`}),`
`,(0,_.jsx)(a,{of:l}),`
`,(0,_.jsx)(r.h2,{id:`tamanhos`,children:`Tamanhos`}),`
`,(0,_.jsxs)(r.p,{children:[`A prop `,(0,_.jsx)(r.code,{children:`size`}),` controla a altura da área clicável: `,(0,_.jsx)(r.code,{children:`small`}),` (32px, padrão), `,(0,_.jsx)(r.code,{children:`medium`}),` (36px) e `,(0,_.jsx)(r.code,{children:`big`}),` (40px). A caixa visual continua com 16px.`]}),`
`,(0,_.jsx)(a,{of:f}),`
`,(0,_.jsx)(r.h2,{id:`caso-de-uso--selecionar-todos`,children:`Caso de uso — Selecionar todos`}),`
`,(0,_.jsx)(r.p,{children:`Padrão comum em tabelas: o checkbox pai entra no estado indeterminado quando apenas parte dos filhos está selecionada.`}),`
`,(0,_.jsx)(a,{of:u}),`
`,(0,_.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,_.jsx)(i,{of:m})]})}function g(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,_.jsx)(t,{...e,children:(0,_.jsx)(h,{...e})}):h(e)}var _;e((()=>{_=s(),c(),r(),p()}))();export{g as default};