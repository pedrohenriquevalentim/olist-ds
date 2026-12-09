import{i as e}from"./preload-helper-CxWOkEOm.js";import{a as t,c as n,l as r,n as i,r as a,x as o}from"./blocks-BPG5OKT9.js";import{t as s}from"./jsx-runtime-CvrI17ha.js";import{t as c}from"./mdx-react-shim-8fThL6ul.js";import{ComDataSelecionada as l,ComLimites as u,DatasBloqueadas as d,NoInputDate as f,Playground as p,SemFinsDeSemana as m,VisaoDeMeses as h,n as g,t as _}from"./Calendar.stories-h6p0i90P.js";function v(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(n,{of:_}),`
`,(0,b.jsx)(r.h1,{id:`calendar`,children:`Calendar`}),`
`,(0,b.jsx)(r.p,{children:`Grade mensal para escolher um dia, com navegação entre meses e destaque do dia selecionado. Use para agendas e filtros por data, ou dentro do popover de um InputDate. Para digitar uma data conhecida, use o InputDate; para escolher só mês ou ano, use o Dropdown.`}),`
`,(0,b.jsx)(r.h2,{id:`import`,children:`Import`}),`
`,(0,b.jsx)(r.pre,{children:(0,b.jsx)(r.code,{className:`language-tsx`,children:`import { Calendar } from '@pedrohenriquevalentim/olist-ds';
`})}),`
`,(0,b.jsx)(r.h2,{id:`uso-básico`,children:`Uso básico`}),`
`,(0,b.jsx)(r.pre,{children:(0,b.jsx)(r.code,{className:`language-tsx`,children:`const [data, setData] = useState<Date | null>(null);

<Calendar value={data} onChange={setData} />
`})}),`
`,(0,b.jsx)(r.h2,{id:`playground`,children:`Playground`}),`
`,(0,b.jsx)(a,{of:p}),`
`,(0,b.jsx)(t,{of:p}),`
`,(0,b.jsx)(r.h2,{id:`com-data-selecionada`,children:`Com data selecionada`}),`
`,(0,b.jsxs)(r.p,{children:[`Sem `,(0,b.jsx)(r.code,{children:`value`}),`, o componente guarda a seleção sozinho; passe `,(0,b.jsx)(r.code,{children:`defaultValue`}),` para começar com um dia marcado.`]}),`
`,(0,b.jsx)(a,{of:l}),`
`,(0,b.jsx)(r.h2,{id:`visão-de-meses`,children:`Visão de meses`}),`
`,(0,b.jsxs)(r.p,{children:[`Clique no título do cabeçalho para alternar para a grade de meses. As setas passam a navegar por ano e escolher um mês volta para a grade de dias. Controle com `,(0,b.jsx)(r.code,{children:`view`}),` e `,(0,b.jsx)(r.code,{children:`onViewChange`}),`.`]}),`
`,(0,b.jsx)(a,{of:h}),`
`,(0,b.jsx)(r.h2,{id:`limites-e-datas-bloqueadas`,children:`Limites e datas bloqueadas`}),`
`,(0,b.jsxs)(r.p,{children:[`Use `,(0,b.jsx)(r.code,{children:`minDate`}),` e `,(0,b.jsx)(r.code,{children:`maxDate`}),` para o intervalo permitido e `,(0,b.jsx)(r.code,{children:`disabledDates`}),` (lista ou função) para bloqueios pontuais. Dias desabilitados não recebem foco e as setas do cabeçalho se desabilitam quando o mês está inteiro fora do intervalo.`]}),`
`,(0,b.jsx)(a,{of:u}),`
`,(0,b.jsx)(a,{of:m}),`
`,(0,b.jsx)(a,{of:d}),`
`,(0,b.jsx)(r.h2,{id:`no-inputdate`,children:`No InputDate`}),`
`,(0,b.jsx)(a,{of:f}),`
`,(0,b.jsx)(r.h2,{id:`acessibilidade`,children:`Acessibilidade`}),`
`,(0,b.jsxs)(r.ul,{children:[`
`,(0,b.jsxs)(r.li,{children:[`Grade com `,(0,b.jsx)(r.code,{children:`role="grid"`}),`, cabeçalhos `,(0,b.jsx)(r.code,{children:`columnheader`}),` com o nome completo do dia da semana e dias com `,(0,b.jsx)(r.code,{children:`role="gridcell"`}),`.`]}),`
`,(0,b.jsxs)(r.li,{children:[`Cada dia tem `,(0,b.jsx)(r.code,{children:`aria-label`}),` com a data completa, `,(0,b.jsx)(r.code,{children:`aria-selected`}),` e `,(0,b.jsx)(r.code,{children:`aria-disabled`}),`; o dia de hoje recebe `,(0,b.jsx)(r.code,{children:`aria-current="date"`}),`.`]}),`
`,(0,b.jsxs)(r.li,{children:[`Setas movem o foco entre dias (pulando os desabilitados), `,(0,b.jsx)(r.code,{children:`Home`}),` e `,(0,b.jsx)(r.code,{children:`End`}),` vão ao início e fim da semana, `,(0,b.jsx)(r.code,{children:`PageUp`}),` e `,(0,b.jsx)(r.code,{children:`PageDown`}),` trocam o mês, `,(0,b.jsx)(r.code,{children:`Enter`}),` e `,(0,b.jsx)(r.code,{children:`Espaço`}),` selecionam.`]}),`
`,(0,b.jsx)(r.li,{children:`Apenas um dia fica na ordem de Tab; dias de outros meses aparecem apagados.`}),`
`]}),`
`,(0,b.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,b.jsx)(i,{of:_})]})}function y(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,b.jsx)(t,{...e,children:(0,b.jsx)(v,{...e})}):v(e)}var b;e((()=>{b=s(),c(),r(),g()}))();export{y as default};