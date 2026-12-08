import{i as e}from"./preload-helper-CxWOkEOm.js";import{a as t,c as n,l as r,r as i,x as a}from"./blocks-CjPgU4qw.js";import{t as o}from"./jsx-runtime-CvrI17ha.js";import{t as s}from"./mdx-react-shim-CJfu-y_o.js";import{Alteracoes as c,Selecao as l,UmSelecionado as u,n as d,t as f}from"./FloatingActionBar.stories-DFFMgUcg.js";function p(e){let r={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...a(),...e.components};return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(n,{of:f}),`
`,(0,h.jsx)(r.h1,{id:`floatingactionbar`,children:`FloatingActionBar`}),`
`,(0,h.jsx)(r.p,{children:`Barra flutuante que reúne as ações de um contexto ativo: ações em massa sobre itens selecionados ou salvar/descartar alterações pendentes.`}),`
`,(0,h.jsx)(r.h2,{id:`import`,children:`Import`}),`
`,(0,h.jsx)(r.pre,{children:(0,h.jsx)(r.code,{className:`language-tsx`,children:`import { FloatingActionBar } from '@pedrohenriquevalentim/olist-ds';
`})}),`
`,(0,h.jsx)(r.h2,{id:`modo-seleção`,children:`Modo seleção`}),`
`,(0,h.jsxs)(r.p,{children:[`Mostra o contador, as ações em massa (`,(0,h.jsx)(r.code,{children:`actions`}),`), ações extras (`,(0,h.jsx)(r.code,{children:`moreActions`}),`) e o botão de limpar seleção quando `,(0,h.jsx)(r.code,{children:`onClear`}),` é informado.`]}),`
`,(0,h.jsx)(i,{of:l}),`
`,(0,h.jsx)(i,{of:u}),`
`,(0,h.jsx)(r.h2,{id:`modo-alterações`,children:`Modo alterações`}),`
`,(0,h.jsx)(i,{of:c}),`
`,(0,h.jsx)(r.h2,{id:`posicionamento`,children:`Posicionamento`}),`
`,(0,h.jsx)(r.p,{children:`O componente não se posiciona. Renderize-o só enquanto houver seleção ou alteração pendente e fixe-o no rodapé:`}),`
`,(0,h.jsx)(r.pre,{children:(0,h.jsx)(r.code,{className:`language-tsx`,children:`<div style={{ position: 'fixed', bottom: 'var(--shape-spacing-x3-24px)', left: '50%', transform: 'translateX(-50%)' }}>
  <FloatingActionBar mode="alteracoes" onSave={salvar} onDiscard={descartar} />
</div>
`})}),`
`,(0,h.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,h.jsx)(t,{}),`
`,(0,h.jsx)(r.h2,{id:`quando-usar`,children:`Quando usar`}),`
`,(0,h.jsx)(r.p,{children:`Só com seleção ou edição em andamento. Máximo de uma barra por tela. O modo wizard (Voltar/Avançar) ainda não existe.`})]})}function m(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,h.jsx)(t,{...e,children:(0,h.jsx)(p,{...e})}):p(e)}var h;e((()=>{h=o(),s(),r(),d()}))();export{m as default};