import{i as e}from"./preload-helper-CxWOkEOm.js";import{a as t,c as n,l as r,n as i,r as a,x as o}from"./blocks-CjPgU4qw.js";import{t as s}from"./jsx-runtime-CvrI17ha.js";import{t as c}from"./mdx-react-shim-CJfu-y_o.js";import{ComDescricao as l,ComIcone as u,Default as d,Navegavel as f,Vertical as p,VerticalComDescricao as m,n as h,t as g}from"./Stepper.stories-B6C5xGbq.js";function _(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(n,{of:g}),`
`,(0,y.jsx)(r.h1,{id:`stepper`,children:`Stepper`}),`
`,(0,y.jsx)(r.p,{children:`Indica o progresso em um fluxo de várias etapas, mostrando a etapa atual, as concluídas e as seguintes. Use em cadastros e fluxos sequenciais com 3 ou mais etapas.`}),`
`,(0,y.jsx)(r.h2,{id:`import`,children:`Import`}),`
`,(0,y.jsx)(r.pre,{children:(0,y.jsx)(r.code,{className:`language-tsx`,children:`import { Stepper } from '@pedrohenriquevalentim/olist-ds';
`})}),`
`,(0,y.jsx)(r.h2,{id:`uso-básico`,children:`Uso básico`}),`
`,(0,y.jsx)(r.pre,{children:(0,y.jsx)(r.code,{className:`language-tsx`,children:`<Stepper
  aria-label="Progresso do cadastro"
  currentStep={1}
  steps={[
    { title: 'Dados da loja' },
    { title: 'Endereço' },
    { title: 'Pagamento' },
  ]}
/>
`})}),`
`,(0,y.jsx)(r.h2,{id:`playground`,children:`Playground`}),`
`,(0,y.jsx)(a,{of:d}),`
`,(0,y.jsx)(t,{of:d}),`
`,(0,y.jsx)(r.h2,{id:`orientação`,children:`Orientação`}),`
`,(0,y.jsxs)(r.p,{children:[`Horizontal por padrão. Use `,(0,y.jsx)(r.code,{children:`orientation="vertical"`}),` em telas estreitas ou quando as etapas têm descrição longa.`]}),`
`,(0,y.jsx)(a,{of:p}),`
`,(0,y.jsx)(r.h2,{id:`com-descrição`,children:`Com descrição`}),`
`,(0,y.jsx)(a,{of:l}),`
`,(0,y.jsx)(a,{of:m}),`
`,(0,y.jsx)(r.h2,{id:`com-ícone`,children:`Com ícone`}),`
`,(0,y.jsxs)(r.p,{children:[`Cada etapa aceita `,(0,y.jsx)(r.code,{children:`icon`}),` (ReactNode, 16px) à esquerda do título; a cor vem do token de ícone padrão. O check das etapas concluídas usa o glifo `,(0,y.jsx)(r.code,{children:`check`}),` do componente Icon.`]}),`
`,(0,y.jsx)(a,{of:u}),`
`,(0,y.jsx)(r.h2,{id:`navegável`,children:`Navegável`}),`
`,(0,y.jsxs)(r.p,{children:[`Com `,(0,y.jsx)(r.code,{children:`onStepClick`}),`, apenas as etapas concluídas viram botões, com o rótulo "Ir para a etapa N: título". Etapas atual e próximas não são clicáveis.`]}),`
`,(0,y.jsx)(a,{of:f}),`
`,(0,y.jsx)(r.h2,{id:`estados`,children:`Estados`}),`
`,(0,y.jsxs)(r.p,{children:[`O estado de cada etapa é derivado de `,(0,y.jsx)(r.code,{children:`currentStep`}),`: índices menores são concluídos (ícone de check), o igual é a etapa atual e os maiores são próximos.`]}),`
`,(0,y.jsx)(r.h2,{id:`quando-não-usar`,children:`Quando não usar`}),`
`,(0,y.jsxs)(r.ul,{children:[`
`,(0,y.jsx)(r.li,{children:`Seções que o usuário alterna livremente: use Tabs.`}),`
`,(0,y.jsx)(r.li,{children:`Conteúdo que expande e recolhe: use Accordion.`}),`
`,(0,y.jsx)(r.li,{children:`Progresso de carregamento ou tarefa contínua: use Progress Bar.`}),`
`]}),`
`,(0,y.jsx)(r.h2,{id:`acessibilidade`,children:`Acessibilidade`}),`
`,(0,y.jsxs)(r.ul,{children:[`
`,(0,y.jsxs)(r.li,{children:[`Renderizado como `,(0,y.jsx)(r.code,{children:`ol`}),` com `,(0,y.jsx)(r.code,{children:`li`}),` por etapa; informe `,(0,y.jsx)(r.code,{children:`aria-label`}),` na lista.`]}),`
`,(0,y.jsxs)(r.li,{children:[`A etapa atual recebe `,(0,y.jsx)(r.code,{children:`aria-current="step"`}),`.`]}),`
`,(0,y.jsx)(r.li,{children:`Texto visualmente oculto "concluída" e "atual" complementa o estado, que nunca depende só de cor ou número.`}),`
`,(0,y.jsxs)(r.li,{children:[`Com `,(0,y.jsx)(r.code,{children:`onStepClick`}),`, as etapas concluídas são `,(0,y.jsx)(r.code,{children:`button`}),` acionados por `,(0,y.jsx)(r.code,{children:`Enter`}),` e `,(0,y.jsx)(r.code,{children:`Space`}),`, com foco visível.`]}),`
`,(0,y.jsx)(r.li,{children:`Se o título não for texto simples, o rótulo do botão fica apenas "Ir para a etapa N".`}),`
`]}),`
`,(0,y.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,y.jsx)(i,{of:g})]})}function v(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,y.jsx)(t,{...e,children:(0,y.jsx)(_,{...e})}):_(e)}var y;e((()=>{y=s(),c(),r(),h()}))();export{v as default};