import{i as e}from"./preload-helper-CxWOkEOm.js";import{a as t,c as n,l as r,n as i,r as a,x as o}from"./blocks-BPG5OKT9.js";import{t as s}from"./jsx-runtime-CvrI17ha.js";import{t as c}from"./mdx-react-shim-8fThL6ul.js";import{AtivacaoManual as l,CincoAbas as u,ComAbaDesabilitada as d,ComBadge as f,ComPaineis as p,Controlado as m,DuasAbas as h,Playground as g,QuatroAbas as _,TresAbas as v,n as y,t as b}from"./Tabs.stories-Cpk9-lS6.js";function x(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(n,{of:b}),`
`,(0,C.jsx)(r.h1,{id:`tabs`,children:`Tabs`}),`
`,(0,C.jsx)(r.p,{children:`Abas em linha para alternar entre visões irmãs de um mesmo contexto na mesma página. A aba ativa se destaca com cor e sublinhado. Diferente do SegmentedButton, que filtra dados, o Tabs troca o conteúdo exibido (painel).`}),`
`,(0,C.jsx)(r.h2,{id:`import`,children:`Import`}),`
`,(0,C.jsx)(r.pre,{children:(0,C.jsx)(r.code,{className:`language-tsx`,children:`import { Tabs } from '@pedrohenriquevalentim/olist-ds';
`})}),`
`,(0,C.jsx)(r.h2,{id:`uso-básico`,children:`Uso básico`}),`
`,(0,C.jsx)(r.pre,{children:(0,C.jsx)(r.code,{className:`language-tsx`,children:`<Tabs
  aria-label="Detalhes do pedido"
  items={[
    { id: 'dados', label: 'Dados', content: <p>Dados do pedido</p> },
    { id: 'historico', label: 'Histórico', content: <p>Histórico</p> },
  ]}
/>
`})}),`
`,(0,C.jsx)(r.h2,{id:`playground`,children:`Playground`}),`
`,(0,C.jsx)(a,{of:g}),`
`,(0,C.jsx)(t,{of:g}),`
`,(0,C.jsx)(r.h2,{id:`quantidade-de-abas`,children:`Quantidade de abas`}),`
`,(0,C.jsx)(r.p,{children:`Recomendado de 2 a 5 abas. Com mais, use InputSelect ou reorganize a página. Passos sequenciais pedem Stepper e filtros de listagem pedem SegmentedButton ou Chip.`}),`
`,(0,C.jsx)(a,{of:h}),`
`,(0,C.jsx)(a,{of:v}),`
`,(0,C.jsx)(a,{of:_}),`
`,(0,C.jsx)(a,{of:u}),`
`,(0,C.jsx)(r.h2,{id:`com-badge`,children:`Com Badge`}),`
`,(0,C.jsxs)(r.p,{children:[`O slot `,(0,C.jsx)(r.code,{children:`badge`}),` recebe um `,(0,C.jsx)(r.code,{children:`ReactNode`}),`, normalmente o componente Badge com uma contagem.`]}),`
`,(0,C.jsx)(a,{of:f}),`
`,(0,C.jsx)(r.h2,{id:`aba-desabilitada`,children:`Aba desabilitada`}),`
`,(0,C.jsx)(a,{of:d}),`
`,(0,C.jsx)(r.h2,{id:`com-painéis`,children:`Com painéis`}),`
`,(0,C.jsxs)(r.p,{children:[`Cada item pode ter `,(0,C.jsx)(r.code,{children:`content`}),`. Só as abas com conteúdo geram um `,(0,C.jsx)(r.code,{children:`tabpanel`}),`, e os painéis inativos ficam com `,(0,C.jsx)(r.code,{children:`hidden`}),`.`]}),`
`,(0,C.jsx)(a,{of:p}),`
`,(0,C.jsx)(r.h2,{id:`ativação-manual`,children:`Ativação manual`}),`
`,(0,C.jsxs)(r.p,{children:[`Com `,(0,C.jsx)(r.code,{children:`activationMode="manual"`}),`, as setas só movem o foco; a aba é ativada com Enter ou Space. Útil quando trocar de painel é custoso.`]}),`
`,(0,C.jsx)(a,{of:l}),`
`,(0,C.jsx)(r.h2,{id:`controlado`,children:`Controlado`}),`
`,(0,C.jsxs)(r.p,{children:[`Use `,(0,C.jsx)(r.code,{children:`value`}),` e `,(0,C.jsx)(r.code,{children:`onChange`}),` para controlar a aba ativa. Sem `,(0,C.jsx)(r.code,{children:`value`}),`, o componente guarda o estado e usa `,(0,C.jsx)(r.code,{children:`defaultValue`}),` (padrão: primeira aba habilitada).`]}),`
`,(0,C.jsx)(a,{of:m}),`
`,(0,C.jsx)(r.h2,{id:`acessibilidade`,children:`Acessibilidade`}),`
`,(0,C.jsxs)(r.ul,{children:[`
`,(0,C.jsxs)(r.li,{children:[`Contêiner com `,(0,C.jsx)(r.code,{children:`role="tablist"`}),`, abas com `,(0,C.jsx)(r.code,{children:`role="tab"`}),`, `,(0,C.jsx)(r.code,{children:`aria-selected`}),` e `,(0,C.jsx)(r.code,{children:`aria-controls`}),`, painéis com `,(0,C.jsx)(r.code,{children:`role="tabpanel"`}),` e `,(0,C.jsx)(r.code,{children:`aria-labelledby`}),`.`]}),`
`,(0,C.jsx)(r.li,{children:`Roving tabindex: só a aba ativa entra na ordem de Tab; o painel é focável.`}),`
`,(0,C.jsxs)(r.li,{children:[(0,C.jsx)(r.code,{children:`ArrowLeft`}),` e `,(0,C.jsx)(r.code,{children:`ArrowRight`}),` navegam com wrap pulando abas desabilitadas; `,(0,C.jsx)(r.code,{children:`Home`}),` e `,(0,C.jsx)(r.code,{children:`End`}),` vão à primeira e à última; no modo manual, `,(0,C.jsx)(r.code,{children:`Enter`}),` e `,(0,C.jsx)(r.code,{children:`Space`}),` ativam.`]}),`
`,(0,C.jsx)(r.li,{children:`A aba ativa tem fundo e sublinhado, não depende só da cor.`}),`
`]}),`
`,(0,C.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,C.jsx)(i,{of:b})]})}function S(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,C.jsx)(t,{...e,children:(0,C.jsx)(x,{...e})}):x(e)}var C;e((()=>{C=s(),c(),r(),y()}))();export{S as default};