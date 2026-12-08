import{i as e}from"./preload-helper-CxWOkEOm.js";import{a as t,c as n,l as r,n as i,r as a,x as o}from"./blocks-CjPgU4qw.js";import{t as s}from"./jsx-runtime-CvrI17ha.js";import{t as c}from"./mdx-react-shim-CJfu-y_o.js";import{Alfanumerico as l,Desabilitado as u,Erro as d,Playground as f,QuatroDigitos as p,Sucesso as m,n as h,t as g}from"./InputToken.stories-DnV7vEDd.js";function _(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(n,{of:g}),`
`,(0,y.jsx)(r.h1,{id:`inputtoken`,children:`InputToken`}),`
`,(0,y.jsx)(r.p,{children:`Campo de código com uma caixa por caractere. Use para confirmar códigos de uso único enviados por SMS, e-mail ou aplicativo autenticador.`}),`
`,(0,y.jsx)(r.h2,{id:`import`,children:`Import`}),`
`,(0,y.jsx)(r.pre,{children:(0,y.jsx)(r.code,{className:`language-tsx`,children:`import { InputToken } from '@pedrohenriquevalentim/olist-ds';
`})}),`
`,(0,y.jsx)(r.h2,{id:`uso-básico`,children:`Uso básico`}),`
`,(0,y.jsx)(r.pre,{children:(0,y.jsx)(r.code,{className:`language-tsx`,children:`const [codigo, setCodigo] = useState('');

<InputToken
  label="Código de verificação"
  value={codigo}
  onChange={setCodigo}
  onComplete={(valor) => verificar(valor)}
  hasSupport
  supportText="Enviamos um código para o seu celular."
/>
`})}),`
`,(0,y.jsx)(r.h2,{id:`playground`,children:`Playground`}),`
`,(0,y.jsx)(a,{of:f}),`
`,(0,y.jsx)(t,{of:f}),`
`,(0,y.jsx)(r.h2,{id:`quantidade-de-caixas`,children:`Quantidade de caixas`}),`
`,(0,y.jsxs)(r.p,{children:[`A prop `,(0,y.jsx)(r.code,{children:`length`}),` define o número de caixas (padrão 6).`]}),`
`,(0,y.jsx)(a,{of:p}),`
`,(0,y.jsx)(r.h2,{id:`caracteres-aceitos`,children:`Caracteres aceitos`}),`
`,(0,y.jsxs)(r.p,{children:[`Por padrão só dígitos (`,(0,y.jsx)(r.code,{children:`characters="numeric"`}),`). Use `,(0,y.jsx)(r.code,{children:`characters="alphanumeric"`}),` para liberar letras.`]}),`
`,(0,y.jsx)(a,{of:l}),`
`,(0,y.jsx)(r.h2,{id:`estados`,children:`Estados`}),`
`,(0,y.jsx)(a,{of:d}),`
`,(0,y.jsx)(a,{of:m}),`
`,(0,y.jsx)(a,{of:u}),`
`,(0,y.jsx)(r.h2,{id:`teclado`,children:`Teclado`}),`
`,(0,y.jsxs)(r.ul,{children:[`
`,(0,y.jsx)(r.li,{children:`Digitar um caractere válido avança para a próxima caixa.`}),`
`,(0,y.jsxs)(r.li,{children:[(0,y.jsx)(r.code,{children:`Backspace`}),` apaga e volta; em caixa vazia, volta e apaga a anterior.`]}),`
`,(0,y.jsxs)(r.li,{children:[(0,y.jsx)(r.code,{children:`ArrowLeft`}),` / `,(0,y.jsx)(r.code,{children:`ArrowRight`}),` movem entre as caixas; `,(0,y.jsx)(r.code,{children:`Home`}),` / `,(0,y.jsx)(r.code,{children:`End`}),` vão à primeira e à última.`]}),`
`,(0,y.jsx)(r.li,{children:`Colar o código completo distribui os caracteres nas caixas.`}),`
`]}),`
`,(0,y.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,y.jsx)(i,{of:g})]})}function v(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,y.jsx)(t,{...e,children:(0,y.jsx)(_,{...e})}):_(e)}var y;e((()=>{y=s(),c(),r(),h()}))();export{v as default};