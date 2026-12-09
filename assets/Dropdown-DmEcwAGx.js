import{i as e}from"./preload-helper-CxWOkEOm.js";import{a as t,c as n,l as r,n as i,r as a,x as o}from"./blocks-BPG5OKT9.js";import{t as s}from"./jsx-runtime-CvrI17ha.js";import{t as c}from"./mdx-react-shim-8fThL6ul.js";import{Desabilitado as l,Multi as u,Playground as d,Single as f,n as p,t as m}from"./Dropdown.stories-BqsmX-SA.js";function h(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(n,{of:m}),`
`,(0,_.jsx)(r.h1,{id:`dropdown`,children:`Dropdown`}),`
`,(0,_.jsxs)(r.p,{children:[`Gatilho compacto em formato pill que abre uma lista de opções. Use em filtros e barras de ferramentas, quando não há espaço (nem necessidade) de um label visível. Para campos de formulário com rótulo e validação, use o `,(0,_.jsx)(r.code,{children:`InputSelect`}),`.`]}),`
`,(0,_.jsx)(r.h2,{id:`import`,children:`Import`}),`
`,(0,_.jsx)(r.pre,{children:(0,_.jsx)(r.code,{className:`language-tsx`,children:`import { Dropdown } from '@pedrohenriquevalentim/olist-ds';
`})}),`
`,(0,_.jsx)(r.h2,{id:`uso-básico`,children:`Uso básico`}),`
`,(0,_.jsx)(r.pre,{children:(0,_.jsx)(r.code,{className:`language-tsx`,children:`const opcoes = [
  { value: 'recentes', label: 'Mais recentes' },
  { value: 'antigos', label: 'Mais antigos' },
];

// Seleção única — value é string
<Dropdown aria-label="Ordenar por" placeholder="Ordenar por" options={opcoes} value={ordem} onChange={setOrdem} />

// Seleção múltipla — value é string[]
<Dropdown variant="multi" aria-label="Filtrar por status" placeholder="Status" options={opcoes} value={status} onChange={setStatus} />
`})}),`
`,(0,_.jsx)(r.h2,{id:`playground`,children:`Playground`}),`
`,(0,_.jsx)(a,{of:d}),`
`,(0,_.jsx)(t,{of:d}),`
`,(0,_.jsx)(r.h2,{id:`single`,children:`Single`}),`
`,(0,_.jsx)(r.p,{children:`A lista fecha ao escolher uma opção e o gatilho mostra o rótulo selecionado.`}),`
`,(0,_.jsx)(a,{of:f}),`
`,(0,_.jsx)(r.h2,{id:`multi`,children:`Multi`}),`
`,(0,_.jsx)(r.p,{children:`Cada item tem um Checkbox e a lista permanece aberta. O gatilho mostra o placeholder, o rótulo (1 item) ou "N selecionados".`}),`
`,(0,_.jsx)(a,{of:u}),`
`,(0,_.jsx)(r.h2,{id:`desabilitado`,children:`Desabilitado`}),`
`,(0,_.jsx)(a,{of:l}),`
`,(0,_.jsx)(r.h2,{id:`acessibilidade`,children:`Acessibilidade`}),`
`,(0,_.jsxs)(r.ul,{children:[`
`,(0,_.jsxs)(r.li,{children:[`Como não há label visível, `,(0,_.jsx)(r.code,{children:`aria-label`}),` é obrigatório.`]}),`
`,(0,_.jsxs)(r.li,{children:[`Gatilho com `,(0,_.jsx)(r.code,{children:`role="combobox"`}),`, lista com `,(0,_.jsx)(r.code,{children:`role="listbox"`}),` e itens com `,(0,_.jsx)(r.code,{children:`role="option"`}),`.`]}),`
`,(0,_.jsxs)(r.li,{children:[`Teclado: `,(0,_.jsx)(r.code,{children:`ArrowUp`}),`/`,(0,_.jsx)(r.code,{children:`ArrowDown`}),` navegam, `,(0,_.jsx)(r.code,{children:`Enter`}),`/`,(0,_.jsx)(r.code,{children:`Space`}),` selecionam (`,(0,_.jsx)(r.code,{children:`Space`}),` também abre), `,(0,_.jsx)(r.code,{children:`Home`}),`/`,(0,_.jsx)(r.code,{children:`End`}),` vão às pontas, `,(0,_.jsx)(r.code,{children:`Escape`}),` fecha e `,(0,_.jsx)(r.code,{children:`Tab`}),` fecha a lista.`]}),`
`,(0,_.jsx)(r.li,{children:`Clicar fora fecha a lista.`}),`
`]}),`
`,(0,_.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,_.jsx)(i,{of:m})]})}function g(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,_.jsx)(t,{...e,children:(0,_.jsx)(h,{...e})}):h(e)}var _;e((()=>{_=s(),c(),r(),p()}))();export{g as default};