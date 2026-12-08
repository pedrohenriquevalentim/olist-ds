import{i as e}from"./preload-helper-CxWOkEOm.js";import{a as t,c as n,l as r,n as i,r as a,x as o}from"./blocks-CjPgU4qw.js";import{t as s}from"./jsx-runtime-CvrI17ha.js";import{t as c}from"./mdx-react-shim-CJfu-y_o.js";import{ComContador as l,Desabilitado as u,ErroPorLimite as d,Linhas as f,Playground as p,Sucesso as m,n as h,t as g}from"./InputParagraph.stories-BXXvxX1Y.js";function _(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(n,{of:g}),`
`,(0,y.jsx)(r.h1,{id:`inputparagraph`,children:`InputParagraph`}),`
`,(0,y.jsx)(r.p,{children:`Campo de texto de várias linhas para observações, descrições e mensagens. A altura é definida pela quantidade de linhas (2 a 5) e o contador de caracteres é opcional.`}),`
`,(0,y.jsx)(r.h2,{id:`import`,children:`Import`}),`
`,(0,y.jsx)(r.pre,{children:(0,y.jsx)(r.code,{className:`language-tsx`,children:`import { InputParagraph } from '@pedrohenriquevalentim/olist-ds';
`})}),`
`,(0,y.jsx)(r.h2,{id:`uso-básico`,children:`Uso básico`}),`
`,(0,y.jsx)(r.pre,{children:(0,y.jsx)(r.code,{className:`language-tsx`,children:`const [texto, setTexto] = useState('');

<InputParagraph
  label="Observações"
  rows={3}
  maxLength={200}
  hasCounter
  value={texto}
  onChange={setTexto}
/>
`})}),`
`,(0,y.jsx)(r.h2,{id:`playground`,children:`Playground`}),`
`,(0,y.jsx)(a,{of:p}),`
`,(0,y.jsx)(t,{of:p}),`
`,(0,y.jsx)(r.h2,{id:`linhas`,children:`Linhas`}),`
`,(0,y.jsxs)(r.p,{children:[`A prop `,(0,y.jsx)(r.code,{children:`rows`}),` aceita 2, 3, 4 ou 5 e define a altura do campo. Quando o texto excede a altura, a rolagem é interna e o campo não tem alça de redimensionamento.`]}),`
`,(0,y.jsx)(a,{of:f}),`
`,(0,y.jsx)(r.h2,{id:`com-contador`,children:`Com contador`}),`
`,(0,y.jsxs)(r.p,{children:[`O contador mostra `,(0,y.jsx)(r.code,{children:`usado/limite`}),` e exige `,(0,y.jsx)(r.code,{children:`maxLength`}),`. Funciona controlado e não controlado, e some quando o campo está desabilitado.`]}),`
`,(0,y.jsx)(a,{of:l}),`
`,(0,y.jsx)(r.h2,{id:`erro-por-limite`,children:`Erro por limite`}),`
`,(0,y.jsxs)(r.p,{children:[`Passar do `,(0,y.jsx)(r.code,{children:`maxLength`}),` coloca o campo em erro visual, mas não bloqueia a digitação nem a colagem.`]}),`
`,(0,y.jsx)(a,{of:d}),`
`,(0,y.jsx)(r.h2,{id:`sucesso`,children:`Sucesso`}),`
`,(0,y.jsx)(a,{of:m}),`
`,(0,y.jsx)(r.h2,{id:`desabilitado`,children:`Desabilitado`}),`
`,(0,y.jsx)(a,{of:u}),`
`,(0,y.jsx)(r.h2,{id:`acessibilidade`,children:`Acessibilidade`}),`
`,(0,y.jsxs)(r.ul,{children:[`
`,(0,y.jsxs)(r.li,{children:[`O label é associado ao campo por `,(0,y.jsx)(r.code,{children:`for`}),`/`,(0,y.jsx)(r.code,{children:`id`}),`.`]}),`
`,(0,y.jsxs)(r.li,{children:[`Texto de apoio e contador entram em `,(0,y.jsx)(r.code,{children:`aria-describedby`}),`; o erro usa `,(0,y.jsx)(r.code,{children:`aria-invalid`}),` e `,(0,y.jsx)(r.code,{children:`role="alert"`}),` no apoio.`]}),`
`,(0,y.jsxs)(r.li,{children:[`O contador é anunciado com `,(0,y.jsx)(r.code,{children:`aria-live="polite"`}),` apenas ao cruzar 90% do limite e ao excedê-lo, para não anunciar a cada tecla.`]}),`
`]}),`
`,(0,y.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,y.jsx)(i,{of:g})]})}function v(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,y.jsx)(t,{...e,children:(0,y.jsx)(_,{...e})}):_(e)}var y;e((()=>{y=s(),c(),r(),h()}))();export{v as default};