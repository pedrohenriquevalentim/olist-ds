import{i as e}from"./preload-helper-CxWOkEOm.js";import{a as t,c as n,l as r,n as i,r as a,x as o}from"./blocks-BPG5OKT9.js";import{t as s}from"./jsx-runtime-CvrI17ha.js";import{t as c}from"./mdx-react-shim-8fThL6ul.js";import{Autocomplete as l,ComDescricao as u,ComIcone as d,Desabilitado as f,Multipla as p,Playground as m,Rolagem as h,Simples as g,n as _,t as v}from"./List.stories-DE8-e_cm.js";function y(e){let r={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...o(),...e.components};return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(n,{of:v}),`
`,(0,x.jsx)(r.h1,{id:`list`,children:`List`}),`
`,(0,x.jsx)(r.p,{children:`Lista de opções em popover, base de seleção do InputSelect, do Dropdown e do Context Switch. Suporta seleção única, múltipla e autocomplete, com ícone e descrição por item.`}),`
`,(0,x.jsxs)(r.p,{children:[`A abertura, o foco e o fechamento são do componente pai. `,(0,x.jsx)(r.code,{children:`List`}),` renderiza `,(0,x.jsx)(r.code,{children:`role="listbox"`}),` e itens `,(0,x.jsx)(r.code,{children:`role="option"`}),` com `,(0,x.jsx)(r.code,{children:`aria-selected`}),`.`]}),`
`,(0,x.jsx)(r.h2,{id:`import`,children:`Import`}),`
`,(0,x.jsx)(r.pre,{children:(0,x.jsx)(r.code,{className:`language-tsx`,children:`import { List, ListItem } from '@pedrohenriquevalentim/olist-ds';
`})}),`
`,(0,x.jsx)(r.h2,{id:`uso-básico`,children:`Uso básico`}),`
`,(0,x.jsx)(r.pre,{children:(0,x.jsx)(r.code,{className:`language-tsx`,children:`const [valor, setValor] = useState('produtos');

<List
  aria-label="Módulos"
  items={[
    { value: 'pedidos', label: 'Pedidos' },
    { value: 'produtos', label: 'Produtos', description: 'Catálogo' },
  ]}
  value={valor}
  onChange={setValor}
/>

{/* Múltipla: value e onChange passam a usar string[] */}
<List aria-label="Módulos" multiple items={itens} value={lista} onChange={setLista} />
`})}),`
`,(0,x.jsx)(r.h2,{id:`playground`,children:`Playground`}),`
`,(0,x.jsx)(a,{of:m}),`
`,(0,x.jsx)(t,{of:m}),`
`,(0,x.jsx)(r.h2,{id:`seleção-única`,children:`Seleção única`}),`
`,(0,x.jsx)(a,{of:g}),`
`,(0,x.jsx)(r.h2,{id:`com-ícone`,children:`Com ícone`}),`
`,(0,x.jsxs)(r.p,{children:[`Ícones são `,(0,x.jsx)(r.code,{children:`ReactNode`}),`; a cor vem do texto do item via `,(0,x.jsx)(r.code,{children:`currentColor`}),`.`]}),`
`,(0,x.jsx)(a,{of:d}),`
`,(0,x.jsx)(r.h2,{id:`com-descrição`,children:`Com descrição`}),`
`,(0,x.jsx)(r.p,{children:`Itens com descrição passam de 40px para 48px.`}),`
`,(0,x.jsx)(a,{of:u}),`
`,(0,x.jsx)(r.h2,{id:`seleção-múltipla`,children:`Seleção múltipla`}),`
`,(0,x.jsx)(r.p,{children:`Cada item exibe o Checkbox do DS (fora do tab order, sem foco duplo).`}),`
`,(0,x.jsx)(a,{of:p}),`
`,(0,x.jsx)(r.h2,{id:`autocomplete`,children:`Autocomplete`}),`
`,(0,x.jsxs)(r.p,{children:[`O pai filtra os `,(0,x.jsx)(r.code,{children:`items`}),`; a lista não faz busca. Mantenha o foco no campo e passe `,(0,x.jsx)(r.code,{children:`activeIndex`}),` para destacar o item ativo.`]}),`
`,(0,x.jsx)(a,{of:l}),`
`,(0,x.jsx)(r.h2,{id:`rolagem`,children:`Rolagem`}),`
`,(0,x.jsxs)(r.p,{children:[`Use `,(0,x.jsx)(r.code,{children:`maxVisibleItems`}),` para definir quantos itens aparecem antes da rolagem (padrão 10).`]}),`
`,(0,x.jsx)(a,{of:h}),`
`,(0,x.jsx)(r.h2,{id:`desabilitado`,children:`Desabilitado`}),`
`,(0,x.jsx)(a,{of:f}),`
`,(0,x.jsx)(r.h2,{id:`teclado`,children:`Teclado`}),`
`,(0,x.jsxs)(r.p,{children:[`Sem `,(0,x.jsx)(r.code,{children:`activeIndex`}),`, a lista recebe foco: `,(0,x.jsx)(r.code,{children:`ArrowUp`}),`/`,(0,x.jsx)(r.code,{children:`ArrowDown`}),` navegam (pulando desabilitados), `,(0,x.jsx)(r.code,{children:`Home`}),`/`,(0,x.jsx)(r.code,{children:`End`}),` vão às pontas e `,(0,x.jsx)(r.code,{children:`Enter`}),` seleciona. `,(0,x.jsx)(r.code,{children:`Escape`}),` e `,(0,x.jsx)(r.code,{children:`Space`}),` ficam com o gatilho do pai.`]}),`
`,(0,x.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,x.jsx)(i,{of:v})]})}function b(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,x.jsx)(t,{...e,children:(0,x.jsx)(y,{...e})}):y(e)}var x;e((()=>{x=s(),c(),r(),_()}))();export{b as default};