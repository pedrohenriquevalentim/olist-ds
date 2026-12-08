import{i as e}from"./preload-helper-CxWOkEOm.js";import{a as t,c as n,l as r,n as i,r as a,x as o}from"./blocks-CjPgU4qw.js";import{t as s}from"./jsx-runtime-CvrI17ha.js";import{t as c}from"./mdx-react-shim-CJfu-y_o.js";import{EspacoReservado as l,Estados as u,FiltroComIcone as d,GrupoDeFiltros as f,Playground as p,n as m,t as h}from"./Chip.stories-DtPfe601.js";function g(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(n,{of:h}),`
`,(0,v.jsx)(r.h1,{id:`chip`,children:`Chip`}),`
`,(0,v.jsx)(r.p,{children:`Filtro ou tag selecionável. Use em grupos para permitir seleção múltipla de categorias, filtros ou atributos.`}),`
`,(0,v.jsx)(r.h2,{id:`import`,children:`Import`}),`
`,(0,v.jsx)(r.pre,{children:(0,v.jsx)(r.code,{className:`language-tsx`,children:`import { Chip } from '@pedrohenriquevalentim/olist-ds';
`})}),`
`,(0,v.jsx)(r.h2,{id:`uso-básico`,children:`Uso básico`}),`
`,(0,v.jsx)(r.pre,{children:(0,v.jsx)(r.code,{className:`language-tsx`,children:`const [selecionado, setSelecionado] = useState(false);

<Chip
  label="Eletrônicos"
  isSelected={selecionado}
  onChange={setSelecionado}
/>
`})}),`
`,(0,v.jsx)(r.h2,{id:`playground`,children:`Playground`}),`
`,(0,v.jsx)(a,{of:p}),`
`,(0,v.jsx)(t,{of:p}),`
`,(0,v.jsx)(r.h2,{id:`estados`,children:`Estados`}),`
`,(0,v.jsx)(a,{of:u}),`
`,(0,v.jsx)(r.h2,{id:`ícones-e-espaço-reservado`,children:`Ícones e espaço reservado`}),`
`,(0,v.jsxs)(r.ul,{children:[`
`,(0,v.jsxs)(r.li,{children:[(0,v.jsx)(r.code,{children:`icon`}),`: ícone mostrado quando o chip está desmarcado (por exemplo, o de filtro). Opcional.`]}),`
`,(0,v.jsxs)(r.li,{children:[(0,v.jsx)(r.code,{children:`selectedIcon`}),`: ícone mostrado quando selecionado. Padrão: check. Opcional.`]}),`
`,(0,v.jsxs)(r.li,{children:[(0,v.jsx)(r.code,{children:`reserveIconSpace`}),`: mantém o espaço do ícone ao desmarcar, para a largura e o texto não se moverem.`]}),`
`]}),`
`,(0,v.jsx)(r.p,{children:`Desabilitado e selecionado usa a cor desabilitada no ícone, igual ao texto.`}),`
`,(0,v.jsx)(a,{of:d}),`
`,(0,v.jsx)(a,{of:l}),`
`,(0,v.jsx)(r.h2,{id:`caso-de-uso--grupo-de-filtros`,children:`Caso de uso — Grupo de filtros`}),`
`,(0,v.jsx)(a,{of:f}),`
`,(0,v.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,v.jsx)(i,{of:h})]})}function _(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,v.jsx)(t,{...e,children:(0,v.jsx)(g,{...e})}):g(e)}var v;e((()=>{v=s(),c(),r(),m()}))();export{_ as default};