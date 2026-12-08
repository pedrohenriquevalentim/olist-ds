import{i as e}from"./preload-helper-CxWOkEOm.js";import{a as t,c as n,l as r,n as i,r as a,x as o}from"./blocks-CjPgU4qw.js";import{t as s}from"./jsx-runtime-CvrI17ha.js";import{t as c}from"./mdx-react-shim-CJfu-y_o.js";import{Estados as l,Grupo as u,Playground as d,Tamanhos as f,n as p,t as m}from"./RadioButton.stories-CDrS6iM3.js";function h(e){let r={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...o(),...e.components};return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(n,{of:m}),`
`,(0,_.jsx)(r.h1,{id:`radiobutton`,children:`RadioButton`}),`
`,(0,_.jsx)(r.p,{children:`Seleção de uma única opção entre 2 e 5 opções visíveis e mutuamente exclusivas. Para múltiplas escolhas independentes, use o Checkbox.`}),`
`,(0,_.jsx)(r.h2,{id:`import`,children:`Import`}),`
`,(0,_.jsx)(r.pre,{children:(0,_.jsx)(r.code,{className:`language-tsx`,children:`import { RadioButton, RadioGroup } from '@pedrohenriquevalentim/olist-ds';
`})}),`
`,(0,_.jsx)(r.h2,{id:`uso-básico`,children:`Uso básico`}),`
`,(0,_.jsx)(r.pre,{children:(0,_.jsx)(r.code,{className:`language-tsx`,children:`const [frete, setFrete] = useState('correios');

<RadioGroup legend="Forma de envio" value={frete} onChange={setFrete}>
  <RadioButton label="Correios" value="correios" />
  <RadioButton label="Transportadora" value="transportadora" />
</RadioGroup>
`})}),`
`,(0,_.jsx)(r.h2,{id:`playground`,children:`Playground`}),`
`,(0,_.jsx)(a,{of:d}),`
`,(0,_.jsx)(t,{of:d}),`
`,(0,_.jsx)(r.h2,{id:`estados`,children:`Estados`}),`
`,(0,_.jsx)(a,{of:l}),`
`,(0,_.jsx)(r.h2,{id:`tamanhos`,children:`Tamanhos`}),`
`,(0,_.jsxs)(r.p,{children:[`A prop `,(0,_.jsx)(r.code,{children:`size`}),` controla a altura da área clicável: `,(0,_.jsx)(r.code,{children:`small`}),` (32px, padrão), `,(0,_.jsx)(r.code,{children:`medium`}),` (36px) e `,(0,_.jsx)(r.code,{children:`big`}),` (40px). A caixa visual continua com 16px.`]}),`
`,(0,_.jsx)(a,{of:f}),`
`,(0,_.jsx)(r.h2,{id:`grupo`,children:`Grupo`}),`
`,(0,_.jsxs)(r.p,{children:[`O `,(0,_.jsx)(r.code,{children:`RadioGroup`}),` renderiza `,(0,_.jsx)(r.code,{children:`role="radiogroup"`}),` com legenda, compartilha o `,(0,_.jsx)(r.code,{children:`name`}),` entre as opções e aceita `,(0,_.jsx)(r.code,{children:`value`}),`/`,(0,_.jsx)(r.code,{children:`onChange`}),` (controlado) ou `,(0,_.jsx)(r.code,{children:`defaultValue`}),`. As setas movem e selecionam a opção.`]}),`
`,(0,_.jsx)(a,{of:u}),`
`,(0,_.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,_.jsx)(i,{of:m})]})}function g(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,_.jsx)(t,{...e,children:(0,_.jsx)(h,{...e})}):h(e)}var _;e((()=>{_=s(),c(),r(),p()}))();export{g as default};