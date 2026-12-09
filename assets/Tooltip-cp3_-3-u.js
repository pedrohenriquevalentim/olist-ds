import{i as e}from"./preload-helper-CxWOkEOm.js";import{a as t,c as n,l as r,n as i,r as a,x as o}from"./blocks-BPG5OKT9.js";import{t as s}from"./jsx-runtime-CvrI17ha.js";import{t as c}from"./mdx-react-shim-8fThL6ul.js";import{ComIconeDeAjuda as l,Controlado as u,Playground as d,Posicoes as f,n as p,t as m}from"./Tooltip.stories-DDlBV-qP.js";function h(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(n,{of:m}),`
`,(0,_.jsx)(r.h1,{id:`tooltip`,children:`Tooltip`}),`
`,(0,_.jsx)(r.p,{children:`Dica curta que aparece ao passar o mouse ou focar um elemento, explicando um ícone ou termo. A seta aponta para o elemento de origem.`}),`
`,(0,_.jsx)(r.h2,{id:`import`,children:`Import`}),`
`,(0,_.jsx)(r.pre,{children:(0,_.jsx)(r.code,{className:`language-tsx`,children:`import { Tooltip } from '@pedrohenriquevalentim/olist-ds';
`})}),`
`,(0,_.jsx)(r.h2,{id:`uso-básico`,children:`Uso básico`}),`
`,(0,_.jsx)(r.pre,{children:(0,_.jsx)(r.code,{className:`language-tsx`,children:`<Tooltip content="Excluir item" placement="top">
  <ButtonIcon aria-label="Excluir" icon={<Icon name="trash" />} />
</Tooltip>
`})}),`
`,(0,_.jsx)(r.h2,{id:`playground`,children:`Playground`}),`
`,(0,_.jsx)(a,{of:d}),`
`,(0,_.jsx)(t,{of:d}),`
`,(0,_.jsx)(r.h2,{id:`posições`,children:`Posições`}),`
`,(0,_.jsxs)(r.p,{children:[(0,_.jsx)(r.code,{children:`placement`}),` define de que lado do gatilho o balão aparece (`,(0,_.jsx)(r.code,{children:`top`}),`, `,(0,_.jsx)(r.code,{children:`bottom`}),`, `,(0,_.jsx)(r.code,{children:`left`}),` ou `,(0,_.jsx)(r.code,{children:`right`}),`). A seta fica na borda do balão voltada ao gatilho.`]}),`
`,(0,_.jsx)(a,{of:f}),`
`,(0,_.jsx)(r.h2,{id:`com-ícone-de-ajuda`,children:`Com ícone de ajuda`}),`
`,(0,_.jsx)(a,{of:l}),`
`,(0,_.jsx)(r.h2,{id:`controlado`,children:`Controlado`}),`
`,(0,_.jsxs)(r.p,{children:[`Use `,(0,_.jsx)(r.code,{children:`open`}),` e `,(0,_.jsx)(r.code,{children:`onOpenChange`}),` para controlar a visibilidade. Sem `,(0,_.jsx)(r.code,{children:`open`}),`, o componente é não controlado (`,(0,_.jsx)(r.code,{children:`defaultOpen`}),` define o início).`]}),`
`,(0,_.jsx)(a,{of:u}),`
`,(0,_.jsx)(r.h2,{id:`acessibilidade`,children:`Acessibilidade`}),`
`,(0,_.jsxs)(r.ul,{children:[`
`,(0,_.jsxs)(r.li,{children:[`O balão tem `,(0,_.jsx)(r.code,{children:`role="tooltip"`}),` e `,(0,_.jsx)(r.code,{children:`id`}),` (por `,(0,_.jsx)(r.code,{children:`useId`}),`, ou a prop `,(0,_.jsx)(r.code,{children:`id`}),`).`]}),`
`,(0,_.jsxs)(r.li,{children:[`Quando o filho é um elemento React, ele é clonado e recebe `,(0,_.jsx)(r.code,{children:`aria-describedby`}),` (mesclado com o existente) enquanto o balão está aberto. Para texto, o wrapper vira focável (`,(0,_.jsx)(r.code,{children:`tabIndex=0`}),`).`]}),`
`,(0,_.jsxs)(r.li,{children:[`Abre no hover e no foco; fecha ao sair, no blur e com `,(0,_.jsx)(r.code,{children:`Escape`}),`. No touch, abre ao focar/tocar.`]}),`
`,(0,_.jsxs)(r.li,{children:[`O balão tem `,(0,_.jsx)(r.code,{children:`pointer-events: none`}),`: não use conteúdo interativo (use um popover).`]}),`
`]}),`
`,(0,_.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,_.jsx)(i,{of:m})]})}function g(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,_.jsx)(t,{...e,children:(0,_.jsx)(h,{...e})}):h(e)}var _;e((()=>{_=s(),c(),r(),p()}))();export{g as default};