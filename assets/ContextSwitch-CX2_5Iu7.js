import{i as e}from"./preload-helper-CxWOkEOm.js";import{a as t,c as n,l as r,n as i,r as a,x as o}from"./blocks-BPG5OKT9.js";import{t as s}from"./jsx-runtime-CvrI17ha.js";import{t as c}from"./mdx-react-shim-8fThL6ul.js";import{Aberto as l,ComDescricao as u,Desabilitado as d,Padrao as f,Preenchido as p,n as m,t as h}from"./ContextSwitch.stories-B5U4m8HR.js";function g(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(n,{of:h}),`
`,(0,v.jsx)(r.h1,{id:`contextswitch`,children:`ContextSwitch`}),`
`,(0,v.jsx)(r.p,{children:`Seletor compacto que mostra o contexto atual (empresa, loja, conta ou ambiente) e permite alternar entre os contextos disponíveis. O gatilho exibe só o nome do contexto; a descrição de cada opção (ex.: CNPJ) aparece apenas na lista aberta.`}),`
`,(0,v.jsxs)(r.p,{children:[`Para filtros de listagem use o `,(0,v.jsx)(r.code,{children:`Dropdown`}),`; para campos de formulário com rótulo e validação, o `,(0,v.jsx)(r.code,{children:`InputSelect`}),`; para trocar de produto, o `,(0,v.jsx)(r.code,{children:`ProductSwitch`}),`.`]}),`
`,(0,v.jsx)(r.h2,{id:`import`,children:`Import`}),`
`,(0,v.jsx)(r.pre,{children:(0,v.jsx)(r.code,{className:`language-tsx`,children:`import { ContextSwitch } from '@pedrohenriquevalentim/olist-ds';
`})}),`
`,(0,v.jsx)(r.h2,{id:`uso-básico`,children:`Uso básico`}),`
`,(0,v.jsx)(r.pre,{children:(0,v.jsx)(r.code,{className:`language-tsx`,children:`const lojas = [
  { value: 'matriz', label: 'Loja Matriz', description: '00.000.000/0001-00' },
  { value: 'filial', label: 'Loja Filial', description: '00.000.000/0002-00' },
];

<ContextSwitch options={lojas} value={loja} onChange={setLoja} />
`})}),`
`,(0,v.jsx)(r.h2,{id:`playground`,children:`Playground`}),`
`,(0,v.jsx)(a,{of:f}),`
`,(0,v.jsx)(t,{of:f}),`
`,(0,v.jsx)(r.h2,{id:`preenchido`,children:`Preenchido`}),`
`,(0,v.jsx)(a,{of:p}),`
`,(0,v.jsx)(r.h2,{id:`com-descrição`,children:`Com descrição`}),`
`,(0,v.jsx)(a,{of:u}),`
`,(0,v.jsx)(r.h2,{id:`aberto`,children:`Aberto`}),`
`,(0,v.jsxs)(r.p,{children:[`No Figma, o estado `,(0,v.jsx)(r.code,{children:`focused`}),` corresponde à lista aberta.`]}),`
`,(0,v.jsx)(a,{of:l}),`
`,(0,v.jsx)(r.h2,{id:`desabilitado`,children:`Desabilitado`}),`
`,(0,v.jsx)(a,{of:d}),`
`,(0,v.jsx)(r.h2,{id:`acessibilidade`,children:`Acessibilidade`}),`
`,(0,v.jsxs)(r.ul,{children:[`
`,(0,v.jsxs)(r.li,{children:[`Sem label visível, o nome acessível vem de `,(0,v.jsx)(r.code,{children:`aria-label`}),`; o padrão é `,(0,v.jsx)(r.code,{children:`Contexto: NOME`}),`.`]}),`
`,(0,v.jsxs)(r.li,{children:[`Gatilho com `,(0,v.jsx)(r.code,{children:`role="combobox"`}),`, `,(0,v.jsx)(r.code,{children:`aria-haspopup="listbox"`}),`, `,(0,v.jsx)(r.code,{children:`aria-expanded`}),` e `,(0,v.jsx)(r.code,{children:`aria-controls`}),`; a lista usa `,(0,v.jsx)(r.code,{children:`role="listbox"`}),` e itens com `,(0,v.jsx)(r.code,{children:`role="option"`}),` e `,(0,v.jsx)(r.code,{children:`aria-selected`}),`.`]}),`
`,(0,v.jsxs)(r.li,{children:[`Teclado: `,(0,v.jsx)(r.code,{children:`ArrowUp`}),`/`,(0,v.jsx)(r.code,{children:`ArrowDown`}),` abrem e navegam, `,(0,v.jsx)(r.code,{children:`Enter`}),`/`,(0,v.jsx)(r.code,{children:`Space`}),` abrem e selecionam, `,(0,v.jsx)(r.code,{children:`Home`}),`/`,(0,v.jsx)(r.code,{children:`End`}),` vão às pontas, `,(0,v.jsx)(r.code,{children:`Escape`}),` fecha.`]}),`
`,(0,v.jsxs)(r.li,{children:[`Clicar fora ou perder o foco (`,(0,v.jsx)(r.code,{children:`Tab`}),`) fecha a lista.`]}),`
`,(0,v.jsx)(r.li,{children:`O valor é sempre único.`}),`
`]}),`
`,(0,v.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,v.jsx)(i,{of:h})]})}function _(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,v.jsx)(t,{...e,children:(0,v.jsx)(g,{...e})}):g(e)}var v;e((()=>{v=s(),c(),r(),m()}))();export{_ as default};