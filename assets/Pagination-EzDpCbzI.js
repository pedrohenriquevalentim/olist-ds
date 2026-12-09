import{i as e}from"./preload-helper-CxWOkEOm.js";import{a as t,c as n,l as r,r as i,x as a}from"./blocks-BPG5OKT9.js";import{t as o}from"./jsx-runtime-CvrI17ha.js";import{t as s}from"./mdx-react-shim-8fThL6ul.js";import{Default as c,MuitasPaginas as l,NoMeio as u,PoucasPaginas as d,SemIndicador as f,SemSeletor as p,n as m,t as h}from"./Pagination.stories-B1yjb8-1.js";function g(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...a(),...e.components};return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(n,{of:h}),`
`,(0,v.jsx)(r.h1,{id:`pagination`,children:`Pagination`}),`
`,(0,v.jsx)(r.p,{children:`Navegação entre páginas de uma listagem: indicador "Página X de Y", números com reticências, botões anterior e próximo e um seletor para pular direto para uma página. Use no rodapé de tabelas e listas com muitos registros.`}),`
`,(0,v.jsx)(r.h2,{id:`import`,children:`Import`}),`
`,(0,v.jsx)(r.pre,{children:(0,v.jsx)(r.code,{className:`language-tsx`,children:`import { Pagination } from '@pedrohenriquevalentim/olist-ds';
`})}),`
`,(0,v.jsx)(r.h2,{id:`uso-básico`,children:`Uso básico`}),`
`,(0,v.jsxs)(r.p,{children:[`O componente é controlado: `,(0,v.jsx)(r.code,{children:`page`}),` começa em 1 e o estado fica com quem usa.`]}),`
`,(0,v.jsx)(r.pre,{children:(0,v.jsx)(r.code,{className:`language-tsx`,children:`const [page, setPage] = useState(1);

<Pagination page={page} pageCount={20} onPageChange={setPage} />
`})}),`
`,(0,v.jsx)(r.h2,{id:`playground`,children:`Playground`}),`
`,(0,v.jsx)(i,{of:c}),`
`,(0,v.jsx)(t,{of:c}),`
`,(0,v.jsx)(r.h2,{id:`poucas-páginas`,children:`Poucas páginas`}),`
`,(0,v.jsxs)(r.p,{children:[`Até `,(0,v.jsx)(r.code,{children:`2 * siblingCount + 5`}),` páginas, todos os números aparecem, sem reticências.`]}),`
`,(0,v.jsx)(i,{of:d}),`
`,(0,v.jsx)(r.h2,{id:`muitas-páginas`,children:`Muitas páginas`}),`
`,(0,v.jsx)(r.p,{children:`A primeira e a última página ficam sempre visíveis. As reticências aparecem à esquerda, à direita ou nos dois lados conforme a página atual.`}),`
`,(0,v.jsx)(i,{of:l}),`
`,(0,v.jsx)(i,{of:u}),`
`,(0,v.jsx)(r.h2,{id:`sem-seletor-e-sem-indicador`,children:`Sem seletor e sem indicador`}),`
`,(0,v.jsx)(i,{of:p}),`
`,(0,v.jsx)(i,{of:f}),`
`,(0,v.jsx)(r.h2,{id:`acessibilidade`,children:`Acessibilidade`}),`
`,(0,v.jsxs)(r.ul,{children:[`
`,(0,v.jsxs)(r.li,{children:[`O componente é um `,(0,v.jsx)(r.code,{children:`nav`}),` com `,(0,v.jsx)(r.code,{children:`aria-label="Paginação"`}),` (personalizável).`]}),`
`,(0,v.jsxs)(r.li,{children:[`A página atual recebe `,(0,v.jsx)(r.code,{children:`aria-current="page"`}),`; cada número tem `,(0,v.jsx)(r.code,{children:`aria-label="Página N"`}),`.`]}),`
`,(0,v.jsx)(r.li,{children:`Os botões "Página anterior" e "Próxima página" ficam desabilitados nas pontas.`}),`
`,(0,v.jsxs)(r.li,{children:[`As reticências são decorativas (`,(0,v.jsx)(r.code,{children:`aria-hidden`}),`) e não recebem foco.`]}),`
`,(0,v.jsx)(r.li,{children:`O seletor "Escolher página" tem navegação por teclado (setas, Enter e Escape).`}),`
`]}),`
`,(0,v.jsx)(r.h2,{id:`quando-não-usar`,children:`Quando não usar`}),`
`,(0,v.jsxs)(r.ul,{children:[`
`,(0,v.jsx)(r.li,{children:`Poucos registros: mostre tudo, sem paginar.`}),`
`,(0,v.jsx)(r.li,{children:`Rolagem contínua: use carregamento progressivo.`}),`
`,(0,v.jsx)(r.li,{children:`Etapas de um fluxo: use Stepper.`}),`
`,(0,v.jsx)(r.li,{children:`Alternar visões do mesmo conteúdo: use SegmentedButton ou Tabs.`}),`
`]})]})}function _(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,v.jsx)(t,{...e,children:(0,v.jsx)(g,{...e})}):g(e)}var v;e((()=>{v=o(),s(),r(),m()}))();export{_ as default};