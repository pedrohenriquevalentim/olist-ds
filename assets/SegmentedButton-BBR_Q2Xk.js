import{i as e}from"./preload-helper-CxWOkEOm.js";import{a as t,c as n,l as r,n as i,r as a,x as o}from"./blocks-BPG5OKT9.js";import{t as s}from"./jsx-runtime-CvrI17ha.js";import{t as c}from"./mdx-react-shim-8fThL6ul.js";import{ComIcones as l,Desabilitado as u,DoisSegmentos as d,Playground as f,RotuloVertical as p,Tres as m,n as h,t as g}from"./SegmentedButton.stories-Dt7A3uSI.js";function _(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(n,{of:g}),`
`,(0,y.jsx)(r.h1,{id:`segmentedbutton`,children:`SegmentedButton`}),`
`,(0,y.jsx)(r.p,{children:`Grupo de botões lado a lado para escolher uma opção entre poucas e mutuamente exclusivas, com efeito imediato. Use para alternar a visão de um mesmo conteúdo (lista ou cards, mensal ou semanal).`}),`
`,(0,y.jsx)(r.h2,{id:`import`,children:`Import`}),`
`,(0,y.jsx)(r.pre,{children:(0,y.jsx)(r.code,{className:`language-tsx`,children:`import { SegmentedButton } from '@pedrohenriquevalentim/olist-ds';
`})}),`
`,(0,y.jsx)(r.h2,{id:`uso-básico`,children:`Uso básico`}),`
`,(0,y.jsx)(r.pre,{children:(0,y.jsx)(r.code,{className:`language-tsx`,children:`const [visao, setVisao] = useState('lista');

<SegmentedButton
  label="Visualização"
  value={visao}
  onChange={setVisao}
  options={[
    { value: 'lista', label: 'Lista' },
    { value: 'cards', label: 'Cards' },
  ]}
/>
`})}),`
`,(0,y.jsx)(r.h2,{id:`playground`,children:`Playground`}),`
`,(0,y.jsx)(a,{of:f}),`
`,(0,y.jsx)(t,{of:f}),`
`,(0,y.jsx)(r.h2,{id:`dois-e-três-segmentos`,children:`Dois e três segmentos`}),`
`,(0,y.jsx)(r.p,{children:`Aceita de 2 a 4 opções curtas. Para mais opções ou textos longos, use InputSelect.`}),`
`,(0,y.jsx)(a,{of:d}),`
`,(0,y.jsx)(a,{of:m}),`
`,(0,y.jsx)(r.h2,{id:`com-ícones`,children:`Com ícones`}),`
`,(0,y.jsxs)(r.p,{children:[`O ícone é um `,(0,y.jsx)(r.code,{children:`ReactNode`}),` por opção e herda a cor do texto (`,(0,y.jsx)(r.code,{children:`currentColor`}),`), inclusive em hover, ativo e desabilitado.`]}),`
`,(0,y.jsx)(a,{of:l}),`
`,(0,y.jsx)(r.h2,{id:`rótulo-vertical`,children:`Rótulo vertical`}),`
`,(0,y.jsxs)(r.p,{children:[`Com `,(0,y.jsx)(r.code,{children:`labelPosition="vertical"`}),` o rótulo fica acima do controle. O slot `,(0,y.jsx)(r.code,{children:`tooltip`}),` recebe um ícone de ajuda ao lado do rótulo.`]}),`
`,(0,y.jsx)(a,{of:p}),`
`,(0,y.jsx)(r.h2,{id:`desabilitado`,children:`Desabilitado`}),`
`,(0,y.jsx)(a,{of:u}),`
`,(0,y.jsx)(r.h2,{id:`acessibilidade`,children:`Acessibilidade`}),`
`,(0,y.jsxs)(r.ul,{children:[`
`,(0,y.jsxs)(r.li,{children:[`Raiz com `,(0,y.jsx)(r.code,{children:`role="radiogroup"`}),` e segmentos com `,(0,y.jsx)(r.code,{children:`role="radio"`}),` e `,(0,y.jsx)(r.code,{children:`aria-checked`}),`.`]}),`
`,(0,y.jsx)(r.li,{children:`Setas movem foco e seleção (roving tabindex); Tab entra e sai do grupo; Space seleciona; Home e End vão à primeira e à última opção.`}),`
`,(0,y.jsx)(r.li,{children:`O segmento ativo tem fundo, texto azul e peso maior, não depende só da cor.`}),`
`]}),`
`,(0,y.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,y.jsx)(i,{of:g})]})}function v(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,y.jsx)(t,{...e,children:(0,y.jsx)(_,{...e})}):_(e)}var y;e((()=>{y=s(),c(),r(),h()}))();export{v as default};