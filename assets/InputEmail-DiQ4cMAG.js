import{i as e}from"./preload-helper-CxWOkEOm.js";import{a as t,c as n,l as r,n as i,r as a,x as o}from"./blocks-CjPgU4qw.js";import{t as s}from"./jsx-runtime-CvrI17ha.js";import{t as c}from"./mdx-react-shim-CJfu-y_o.js";import{ComErro as l,ComValidacao as u,Desabilitado as d,Playground as f,Sucesso as p,n as m,t as h}from"./InputEmail.stories-BvIWODuE.js";function g(e){let r={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...o(),...e.components};return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(n,{of:h}),`
`,(0,v.jsx)(r.h1,{id:`inputemail`,children:`InputEmail`}),`
`,(0,v.jsxs)(r.p,{children:[`Campo de e-mail de linha única, com teclado e preenchimento automático apropriados e validação opcional de formato. É um wrapper fino de `,(0,v.jsx)(r.code,{children:`InputText`}),`.`]}),`
`,(0,v.jsx)(r.h2,{id:`import`,children:`Import`}),`
`,(0,v.jsx)(r.pre,{children:(0,v.jsx)(r.code,{className:`language-tsx`,children:`import { InputEmail } from '@pedrohenriquevalentim/olist-ds';
`})}),`
`,(0,v.jsx)(r.h2,{id:`uso-básico`,children:`Uso básico`}),`
`,(0,v.jsx)(r.pre,{children:(0,v.jsx)(r.code,{className:`language-tsx`,children:`const [email, setEmail] = useState('');

<InputEmail
  label="E-mail"
  value={email}
  onChange={setEmail}
  validateOnBlur
/>
`})}),`
`,(0,v.jsxs)(r.p,{children:[`Por padrão, o campo usa `,(0,v.jsx)(r.code,{children:`type="email"`}),`, `,(0,v.jsx)(r.code,{children:`autoComplete="email"`}),`, `,(0,v.jsx)(r.code,{children:`inputMode="email"`}),` e o placeholder `,(0,v.jsx)(r.code,{children:`nome@email.com`}),`. O placeholder não substitui o label.`]}),`
`,(0,v.jsx)(r.h2,{id:`playground`,children:`Playground`}),`
`,(0,v.jsx)(a,{of:f}),`
`,(0,v.jsx)(t,{of:f}),`
`,(0,v.jsx)(r.h2,{id:`validação`,children:`Validação`}),`
`,(0,v.jsxs)(r.p,{children:[`Com `,(0,v.jsx)(r.code,{children:`validateOnBlur`}),`, ao sair do campo com um valor de formato inválido o campo entra em erro e exibe o texto de apoio `,(0,v.jsx)(r.code,{children:`Informe um e-mail válido`}),` (personalizável em `,(0,v.jsx)(r.code,{children:`invalidMessage`}),`). O erro some ao digitar novamente. Campo vazio não é considerado inválido.`]}),`
`,(0,v.jsx)(a,{of:u}),`
`,(0,v.jsx)(r.h2,{id:`erro-do-consumidor`,children:`Erro do consumidor`}),`
`,(0,v.jsxs)(r.p,{children:[`Erros informados via `,(0,v.jsx)(r.code,{children:`isError`}),`, `,(0,v.jsx)(r.code,{children:`hasSupport`}),` e `,(0,v.jsx)(r.code,{children:`supportText`}),` (por exemplo, retorno do servidor) têm prioridade sobre a validação interna e não são apagados ao digitar.`]}),`
`,(0,v.jsx)(a,{of:l}),`
`,(0,v.jsx)(r.h2,{id:`sucesso`,children:`Sucesso`}),`
`,(0,v.jsx)(a,{of:p}),`
`,(0,v.jsx)(r.h2,{id:`desabilitado`,children:`Desabilitado`}),`
`,(0,v.jsx)(a,{of:d}),`
`,(0,v.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,v.jsxs)(r.p,{children:[`Além das props abaixo, aceita todas as props de `,(0,v.jsx)(r.code,{children:`InputText`}),`.`]}),`
`,(0,v.jsx)(i,{of:h})]})}function _(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,v.jsx)(t,{...e,children:(0,v.jsx)(g,{...e})}):g(e)}var v;e((()=>{v=s(),c(),r(),m()}))();export{_ as default};