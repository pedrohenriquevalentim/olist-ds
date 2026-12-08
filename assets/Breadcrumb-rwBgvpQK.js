import{i as e}from"./preload-helper-CxWOkEOm.js";import{a as t,c as n,l as r,n as i,r as a,x as o}from"./blocks-CjPgU4qw.js";import{t as s}from"./jsx-runtime-CvrI17ha.js";import{t as c}from"./mdx-react-shim-CJfu-y_o.js";import{CincoNiveis as l,ComHome as u,ComOnClick as d,DoisNiveis as f,Playground as p,QuatroNiveis as m,TresNiveis as h,UmNivel as g,n as _,t as v}from"./Breadcrumb.stories-C2NYhJsG.js";function y(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(n,{of:v}),`
`,(0,x.jsx)(r.h1,{id:`breadcrumb`,children:`Breadcrumb`}),`
`,(0,x.jsx)(r.p,{children:`Trilha de navegação que mostra onde o usuário está na hierarquia do produto e permite voltar a qualquer nível anterior. A última entrada é a página atual. Para fluxos lineares com etapas, use o Stepper; para um link isolado de voltar, use o Link.`}),`
`,(0,x.jsx)(r.h2,{id:`import`,children:`Import`}),`
`,(0,x.jsx)(r.pre,{children:(0,x.jsx)(r.code,{className:`language-tsx`,children:`import { Breadcrumb } from '@pedrohenriquevalentim/olist-ds';
`})}),`
`,(0,x.jsx)(r.h2,{id:`uso-básico`,children:`Uso básico`}),`
`,(0,x.jsx)(r.pre,{children:(0,x.jsx)(r.code,{className:`language-tsx`,children:`<Breadcrumb
  homeIcon={<Icon name="home" size={16} color="currentColor" />}
  homeHref="/"
  items={[
    { label: 'Produtos', href: '/produtos' },
    { label: 'Categorias', href: '/produtos/categorias' },
    { label: 'Calçados' },
  ]}
/>
`})}),`
`,(0,x.jsx)(r.h2,{id:`playground`,children:`Playground`}),`
`,(0,x.jsx)(a,{of:p}),`
`,(0,x.jsx)(t,{of:p}),`
`,(0,x.jsx)(r.h2,{id:`níveis`,children:`Níveis`}),`
`,(0,x.jsx)(r.p,{children:`A trilha aceita de 1 a 5 níveis. Não há colapso nem truncamento.`}),`
`,(0,x.jsx)(a,{of:g}),`
`,(0,x.jsx)(a,{of:f}),`
`,(0,x.jsx)(a,{of:h}),`
`,(0,x.jsx)(a,{of:m}),`
`,(0,x.jsx)(a,{of:l}),`
`,(0,x.jsx)(r.h2,{id:`item-inicial-home`,children:`Item inicial (home)`}),`
`,(0,x.jsxs)(r.p,{children:[(0,x.jsx)(r.code,{children:`homeIcon`}),` exibe um item inicial com o visual do ButtonIcon tertiary/big. Como o ButtonIcon renderiza apenas `,(0,x.jsx)(r.code,{children:`button`}),`, o Breadcrumb usa um `,(0,x.jsx)(r.code,{children:`a`}),` com as mesmas classes e tokens, apontando para `,(0,x.jsx)(r.code,{children:`homeHref`}),`.`]}),`
`,(0,x.jsx)(a,{of:u}),`
`,(0,x.jsx)(r.h2,{id:`página-atual`,children:`Página atual`}),`
`,(0,x.jsxs)(r.p,{children:[`O último item de `,(0,x.jsx)(r.code,{children:`items`}),` é a página atual: renderiza um `,(0,x.jsx)(r.code,{children:`span`}),` com `,(0,x.jsx)(r.code,{children:`aria-current="page"`}),` e nunca é clicável, mesmo que tenha `,(0,x.jsx)(r.code,{children:`href`}),`.`]}),`
`,(0,x.jsx)(r.h2,{id:`onclick`,children:`onClick`}),`
`,(0,x.jsxs)(r.p,{children:[`Use `,(0,x.jsx)(r.code,{children:`onClick`}),` nos níveis anteriores para integrar com um router. Com `,(0,x.jsx)(r.code,{children:`href`}),`, o link continua funcionando sem JavaScript. Sem `,(0,x.jsx)(r.code,{children:`href`}),`, o item recebe `,(0,x.jsx)(r.code,{children:`role="link"`}),` e `,(0,x.jsx)(r.code,{children:`tabIndex=0`}),` e responde a Enter.`]}),`
`,(0,x.jsx)(a,{of:d}),`
`,(0,x.jsx)(r.h2,{id:`acessibilidade`,children:`Acessibilidade`}),`
`,(0,x.jsxs)(r.ul,{children:[`
`,(0,x.jsxs)(r.li,{children:[`A estrutura é `,(0,x.jsx)(r.code,{children:`nav`}),`, `,(0,x.jsx)(r.code,{children:`ol`}),` e `,(0,x.jsx)(r.code,{children:`li`}),`, com `,(0,x.jsx)(r.code,{children:`aria-label`}),` padrão "Você está aqui" (substituível).`]}),`
`,(0,x.jsxs)(r.li,{children:[`Os separadores (chevron) são decorativos e ficam com `,(0,x.jsx)(r.code,{children:`aria-hidden="true"`}),`.`]}),`
`,(0,x.jsxs)(r.li,{children:[`O item inicial tem nome acessível via `,(0,x.jsx)(r.code,{children:`homeLabel`}),` (padrão "Início").`]}),`
`,(0,x.jsxs)(r.li,{children:[`Foco visível com os tokens `,(0,x.jsx)(r.code,{children:`focus-border-*`}),`.`]}),`
`]}),`
`,(0,x.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,x.jsx)(i,{of:v})]})}function b(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,x.jsx)(t,{...e,children:(0,x.jsx)(y,{...e})}):y(e)}var x;e((()=>{x=s(),c(),r(),_()}))();export{b as default};