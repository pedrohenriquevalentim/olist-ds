import{i as e}from"./preload-helper-CxWOkEOm.js";import{a as t,c as n,l as r,n as i,r as a,x as o}from"./blocks-BPG5OKT9.js";import{t as s}from"./jsx-runtime-CvrI17ha.js";import{t as c}from"./mdx-react-shim-8fThL6ul.js";import{ComCalendario as l,ComErro as u,ComValor as d,Desabilitado as f,Playground as p,n as m,t as h}from"./InputDate.stories-DphHOhIY.js";function g(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(n,{of:h}),`
`,(0,v.jsx)(r.h1,{id:`inputdate`,children:`InputDate`}),`
`,(0,v.jsx)(r.p,{children:`Campo de data que aceita digitação no formato DD/MM/AAAA e, opcionalmente, abre um calendário como seletor. Use para informar uma data específica: vencimento, emissão, nascimento.`}),`
`,(0,v.jsx)(r.h2,{id:`import`,children:`Import`}),`
`,(0,v.jsx)(r.pre,{children:(0,v.jsx)(r.code,{className:`language-tsx`,children:`import { InputDate } from '@pedrohenriquevalentim/olist-ds';
`})}),`
`,(0,v.jsx)(r.h2,{id:`uso-básico`,children:`Uso básico`}),`
`,(0,v.jsx)(r.pre,{children:(0,v.jsx)(r.code,{className:`language-tsx`,children:`const [data, setData] = useState('');

<InputDate
  label="Vencimento"
  value={data}
  onChange={(valor, date) => {
    setData(valor);
    // date só vem preenchido quando a data completa é válida
  }}
  hasSupport
/>
`})}),`
`,(0,v.jsx)(r.h2,{id:`playground`,children:`Playground`}),`
`,(0,v.jsx)(a,{of:p}),`
`,(0,v.jsx)(t,{of:p}),`
`,(0,v.jsx)(r.h2,{id:`com-valor`,children:`Com valor`}),`
`,(0,v.jsx)(a,{of:d}),`
`,(0,v.jsx)(r.h2,{id:`com-erro`,children:`Com erro`}),`
`,(0,v.jsxs)(r.p,{children:[`O componente não força o erro: valide `,(0,v.jsx)(r.code,{children:`date === null`}),` (ou o intervalo `,(0,v.jsx)(r.code,{children:`min`}),`/`,(0,v.jsx)(r.code,{children:`max`}),`) e passe `,(0,v.jsx)(r.code,{children:`isError`}),`.`]}),`
`,(0,v.jsx)(a,{of:u}),`
`,(0,v.jsx)(r.h2,{id:`desabilitado`,children:`Desabilitado`}),`
`,(0,v.jsx)(a,{of:f}),`
`,(0,v.jsx)(r.h2,{id:`com-calendário`,children:`Com calendário`}),`
`,(0,v.jsxs)(r.p,{children:[`O slot `,(0,v.jsx)(r.code,{children:`calendar`}),` recebe o Calendar em um popover abaixo do campo, aberto no foco e fechado com Escape ou clique fora. Use `,(0,v.jsx)(r.code,{children:`open`}),` e `,(0,v.jsx)(r.code,{children:`onOpenChange`}),` para controlar.`]}),`
`,(0,v.jsx)(a,{of:l}),`
`,(0,v.jsx)(r.h2,{id:`acessibilidade`,children:`Acessibilidade`}),`
`,(0,v.jsxs)(r.ul,{children:[`
`,(0,v.jsxs)(r.li,{children:[`Label associado ao campo; `,(0,v.jsx)(r.code,{children:`aria-describedby`}),` aponta para o texto de apoio.`]}),`
`,(0,v.jsxs)(r.li,{children:[(0,v.jsx)(r.code,{children:`aria-invalid`}),` e `,(0,v.jsx)(r.code,{children:`role="alert"`}),` no apoio quando `,(0,v.jsx)(r.code,{children:`isError`}),`.`]}),`
`,(0,v.jsxs)(r.li,{children:[`Com `,(0,v.jsx)(r.code,{children:`calendar`}),`: `,(0,v.jsx)(r.code,{children:`role="combobox"`}),`, `,(0,v.jsx)(r.code,{children:`aria-haspopup="dialog"`}),` e `,(0,v.jsx)(r.code,{children:`aria-expanded`}),`; o popover é um `,(0,v.jsx)(r.code,{children:`role="dialog"`}),` com nome "Escolher data".`]}),`
`,(0,v.jsxs)(r.li,{children:[`O ícone de calendário é decorativo (`,(0,v.jsx)(r.code,{children:`aria-hidden`}),`).`]}),`
`]}),`
`,(0,v.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,v.jsx)(i,{of:h})]})}function _(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,v.jsx)(t,{...e,children:(0,v.jsx)(g,{...e})}):g(e)}var v;e((()=>{v=s(),c(),r(),m()}))();export{_ as default};