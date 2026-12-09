import{i as e}from"./preload-helper-CxWOkEOm.js";import{a as t,c as n,l as r,n as i,r as a,x as o}from"./blocks-BPG5OKT9.js";import{t as s}from"./jsx-runtime-CvrI17ha.js";import{t as c}from"./mdx-react-shim-8fThL6ul.js";import{ComLabel as l,Desabilitado as u,Estados as d,Playground as f,n as p,t as m}from"./Toggle.stories-BJe9Kdnl.js";function h(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(n,{of:m}),`
`,(0,_.jsx)(r.h1,{id:`toggle`,children:`Toggle`}),`
`,(0,_.jsx)(r.p,{children:`Liga ou desliga uma configuração, com efeito imediato. Use para preferências de estado binário que se aplicam na hora, sem botão de salvar.`}),`
`,(0,_.jsx)(r.h2,{id:`import`,children:`Import`}),`
`,(0,_.jsx)(r.pre,{children:(0,_.jsx)(r.code,{className:`language-tsx`,children:`import { Toggle } from '@pedrohenriquevalentim/olist-ds';
`})}),`
`,(0,_.jsx)(r.h2,{id:`uso-básico`,children:`Uso básico`}),`
`,(0,_.jsx)(r.pre,{children:(0,_.jsx)(r.code,{className:`language-tsx`,children:`const [ativo, setAtivo] = useState(false);

<Toggle
  label="Receber notificações"
  checked={ativo}
  onChange={(e) => setAtivo(e.target.checked)}
/>

{/* Sem label visível: informe aria-label */}
<Toggle aria-label="Modo escuro" />
`})}),`
`,(0,_.jsx)(r.h2,{id:`playground`,children:`Playground`}),`
`,(0,_.jsx)(a,{of:f}),`
`,(0,_.jsx)(t,{of:f}),`
`,(0,_.jsx)(r.h2,{id:`estados`,children:`Estados`}),`
`,(0,_.jsx)(r.p,{children:`Desligado, ligado e desabilitado (desligado e ligado). Hover, pressed e foco por teclado são aplicados automaticamente.`}),`
`,(0,_.jsx)(a,{of:d}),`
`,(0,_.jsx)(r.h2,{id:`com-label`,children:`Com label`}),`
`,(0,_.jsx)(a,{of:l}),`
`,(0,_.jsx)(r.h2,{id:`desabilitado`,children:`Desabilitado`}),`
`,(0,_.jsx)(r.p,{children:`Quando desabilitado e ligado, o componente mantém o azul esmaecido com os tokens de disabled.`}),`
`,(0,_.jsx)(a,{of:u}),`
`,(0,_.jsx)(r.h2,{id:`acessibilidade`,children:`Acessibilidade`}),`
`,(0,_.jsxs)(r.ul,{children:[`
`,(0,_.jsxs)(r.li,{children:[`Renderiza `,(0,_.jsx)(r.code,{children:`input type="checkbox"`}),` com `,(0,_.jsx)(r.code,{children:`role="switch"`}),` e `,(0,_.jsx)(r.code,{children:`aria-checked`}),`.`]}),`
`,(0,_.jsxs)(r.li,{children:[(0,_.jsx)(r.code,{children:`Space`}),` e `,(0,_.jsx)(r.code,{children:`Enter`}),` alternam o estado.`]}),`
`,(0,_.jsxs)(r.li,{children:[`Precisa de nome acessível: passe `,(0,_.jsx)(r.code,{children:`label`}),` ou `,(0,_.jsx)(r.code,{children:`aria-label`}),`.`]}),`
`]}),`
`,(0,_.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,_.jsx)(i,{of:m})]})}function g(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,_.jsx)(t,{...e,children:(0,_.jsx)(h,{...e})}):h(e)}var _;e((()=>{_=s(),c(),r(),p()}))();export{g as default};