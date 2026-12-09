import{i as e}from"./preload-helper-CxWOkEOm.js";import{a as t,c as n,l as r,n as i,r as a,x as o}from"./blocks-BPG5OKT9.js";import{t as s}from"./jsx-runtime-CvrI17ha.js";import{t as c}from"./mdx-react-shim-8fThL6ul.js";import{ComIconePersonalizado as l,Playground as u,Status as d,Tags as f,n as p,t as m}from"./Badge.stories-CFdJVOqt.js";function h(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(n,{of:m}),`
`,(0,_.jsx)(r.h1,{id:`badge`,children:`Badge`}),`
`,(0,_.jsx)(r.p,{children:`Etiqueta compacta que comunica o status ou a categoria de um item. Não é interativa: para filtros use Chip e para ações use Button.`}),`
`,(0,_.jsx)(r.h2,{id:`import`,children:`Import`}),`
`,(0,_.jsx)(r.pre,{children:(0,_.jsx)(r.code,{className:`language-tsx`,children:`import { Badge } from '@pedrohenriquevalentim/olist-ds';
`})}),`
`,(0,_.jsx)(r.h2,{id:`uso-básico`,children:`Uso básico`}),`
`,(0,_.jsx)(r.pre,{children:(0,_.jsx)(r.code,{className:`language-tsx`,children:`<Badge type="tag" intent="brand">Novidade</Badge>

<Badge type="status" intent="success">Pedido aprovado</Badge>

{/* Ícone personalizado (ReactNode com currentColor) */}
<Badge type="status" intent="warning" icon={<Icon name="alert-circle" size={16} color="currentColor" />}>
  Pagamento pendente
</Badge>
`})}),`
`,(0,_.jsx)(r.h2,{id:`playground`,children:`Playground`}),`
`,(0,_.jsx)(a,{of:u}),`
`,(0,_.jsx)(t,{of:u}),`
`,(0,_.jsx)(r.h2,{id:`tags`,children:`Tags`}),`
`,(0,_.jsxs)(r.p,{children:[`Fundo sólido, usadas para classificar por categoria. Aceitam os intents `,(0,_.jsx)(r.code,{children:`brand`}),`, `,(0,_.jsx)(r.code,{children:`accent`}),`, `,(0,_.jsx)(r.code,{children:`informative`}),` e `,(0,_.jsx)(r.code,{children:`neutral`}),`.`]}),`
`,(0,_.jsx)(a,{of:f}),`
`,(0,_.jsx)(r.h2,{id:`status`,children:`Status`}),`
`,(0,_.jsxs)(r.p,{children:[`Fundo suave, usados para indicar a situação de um item. Aceitam `,(0,_.jsx)(r.code,{children:`success`}),`, `,(0,_.jsx)(r.code,{children:`error`}),`, `,(0,_.jsx)(r.code,{children:`warning`}),`, `,(0,_.jsx)(r.code,{children:`brand`}),`, `,(0,_.jsx)(r.code,{children:`informative`}),` e `,(0,_.jsx)(r.code,{children:`neutral`}),`.`]}),`
`,(0,_.jsx)(a,{of:d}),`
`,(0,_.jsx)(r.h2,{id:`ícone-personalizado`,children:`Ícone personalizado`}),`
`,(0,_.jsxs)(r.p,{children:[`Sem a prop `,(0,_.jsx)(r.code,{children:`icon`}),`, cada intent usa um ícone padrão. O ícone herda a cor do texto por `,(0,_.jsx)(r.code,{children:`currentColor`}),` e fica oculto para leitores de tela.`]}),`
`,(0,_.jsx)(a,{of:l}),`
`,(0,_.jsx)(r.h2,{id:`acessibilidade`,children:`Acessibilidade`}),`
`,(0,_.jsxs)(r.ul,{children:[`
`,(0,_.jsx)(r.li,{children:`O texto é obrigatório: o significado nunca depende só da cor.`}),`
`,(0,_.jsxs)(r.li,{children:[`O ícone é decorativo (`,(0,_.jsx)(r.code,{children:`aria-hidden`}),`).`]}),`
`,(0,_.jsxs)(r.li,{children:[`Não recebe foco nem tem `,(0,_.jsx)(r.code,{children:`role`}),` especial.`]}),`
`]}),`
`,(0,_.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,_.jsx)(i,{of:m})]})}function g(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,_.jsx)(t,{...e,children:(0,_.jsx)(h,{...e})}):h(e)}var _;e((()=>{_=s(),c(),r(),p()}))();export{g as default};