import{i as e}from"./preload-helper-CxWOkEOm.js";import{a as t,c as n,l as r,r as i,x as a}from"./blocks-BPG5OKT9.js";import{t as o}from"./jsx-runtime-CvrI17ha.js";import{t as s}from"./mdx-react-shim-8fThL6ul.js";import{ComAcao as c,Intencoes as l,Neutro as u,Sucesso as d,n as f,t as p}from"./Toast.stories-4hEnhoF9.js";function m(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...a(),...e.components};return(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(n,{of:p}),`
`,(0,g.jsx)(r.h1,{id:`toast`,children:`Toast`}),`
`,(0,g.jsx)(r.p,{children:`Mensagem temporária que confirma o resultado de uma ação sem interromper o trabalho, como salvar, enviar ou falhar. Some sozinha ou pode ser fechada.`}),`
`,(0,g.jsx)(r.h2,{id:`import`,children:`Import`}),`
`,(0,g.jsx)(r.pre,{children:(0,g.jsx)(r.code,{className:`language-tsx`,children:`import { Toast } from '@pedrohenriquevalentim/olist-ds';
`})}),`
`,(0,g.jsx)(r.h2,{id:`uso-básico`,children:`Uso básico`}),`
`,(0,g.jsx)(r.pre,{children:(0,g.jsx)(r.code,{className:`language-tsx`,children:`<Toast
  intent="success"
  title="Pedido salvo"
  description="As alterações foram aplicadas."
  duration={5000}
  onClose={() => setAberto(false)}
/>
`})}),`
`,(0,g.jsx)(i,{of:d}),`
`,(0,g.jsx)(r.h2,{id:`intenções`,children:`Intenções`}),`
`,(0,g.jsxs)(r.p,{children:[(0,g.jsx)(r.code,{children:`neutral`}),`, `,(0,g.jsx)(r.code,{children:`informative`}),`, `,(0,g.jsx)(r.code,{children:`success`}),`, `,(0,g.jsx)(r.code,{children:`warning`}),`, `,(0,g.jsx)(r.code,{children:`error`}),` e `,(0,g.jsx)(r.code,{children:`loading`}),`. Cada intenção tem ícone padrão próprio; `,(0,g.jsx)(r.code,{children:`loading`}),` usa um spinner circular que respeita `,(0,g.jsx)(r.code,{children:`prefers-reduced-motion`}),`.`]}),`
`,(0,g.jsx)(i,{of:l}),`
`,(0,g.jsx)(r.h2,{id:`com-ação`,children:`Com ação`}),`
`,(0,g.jsxs)(r.p,{children:[`Use `,(0,g.jsx)(r.code,{children:`action={{ label, onClick }}`}),` para uma ação rápida, como Desfazer. Também aceita um ReactNode.`]}),`
`,(0,g.jsx)(i,{of:c}),`
`,(0,g.jsx)(r.h2,{id:`fechamento`,children:`Fechamento`}),`
`,(0,g.jsxs)(r.ul,{children:[`
`,(0,g.jsxs)(r.li,{children:[`O botão fechar só aparece se `,(0,g.jsx)(r.code,{children:`onClose`}),` for informado.`]}),`
`,(0,g.jsxs)(r.li,{children:[(0,g.jsx)(r.code,{children:`duration`}),` (ms, mínimo 5000) fecha o Toast chamando `,(0,g.jsx)(r.code,{children:`onClose`}),`. O tempo pausa no hover e no foco.`]}),`
`,(0,g.jsxs)(r.li,{children:[(0,g.jsx)(r.code,{children:`loading`}),` nunca fecha sozinho: substitua-o pelo resultado quando a ação terminar.`]}),`
`,(0,g.jsxs)(r.li,{children:[(0,g.jsx)(r.code,{children:`Escape`}),` com o foco dentro do Toast também chama `,(0,g.jsx)(r.code,{children:`onClose`}),`.`]}),`
`]}),`
`,(0,g.jsx)(r.h2,{id:`quando-usar`,children:`Quando usar`}),`
`,(0,g.jsxs)(r.ul,{children:[`
`,(0,g.jsx)(r.li,{children:`Confirmar que uma ação foi concluída ("Pedido salvo").`}),`
`,(0,g.jsx)(r.li,{children:`Avisar de falhas que não bloqueiam o fluxo.`}),`
`,(0,g.jsxs)(r.li,{children:[`Indicar uma ação em andamento (`,(0,g.jsx)(r.code,{children:`loading`}),`) e depois substituí-la pelo resultado.`]}),`
`]}),`
`,(0,g.jsx)(r.h2,{id:`quando-não-usar`,children:`Quando não usar`}),`
`,(0,g.jsxs)(r.ul,{children:[`
`,(0,g.jsx)(r.li,{children:`Erro de campo de formulário: use o texto de apoio do campo.`}),`
`,(0,g.jsx)(r.li,{children:`Decisão ou confirmação que exige resposta: use Alert Dialog.`}),`
`,(0,g.jsx)(r.li,{children:`Aviso persistente da tela: use Alert Bar.`}),`
`,(0,g.jsx)(r.li,{children:`Evento da central de notificações: use NotificationCard.`}),`
`]}),`
`,(0,g.jsx)(r.h2,{id:`acessibilidade`,children:`Acessibilidade`}),`
`,(0,g.jsxs)(r.ul,{children:[`
`,(0,g.jsxs)(r.li,{children:[(0,g.jsx)(r.code,{children:`role="status"`}),` e `,(0,g.jsx)(r.code,{children:`aria-live="polite"`}),` nas intenções neutral, informative, success, warning e loading.`]}),`
`,(0,g.jsxs)(r.li,{children:[(0,g.jsx)(r.code,{children:`role="alert"`}),` e `,(0,g.jsx)(r.code,{children:`aria-live="assertive"`}),` em `,(0,g.jsx)(r.code,{children:`error`}),`.`]}),`
`,(0,g.jsxs)(r.li,{children:[`O ícone é decorativo (`,(0,g.jsx)(r.code,{children:`aria-hidden`}),`).`]}),`
`,(0,g.jsxs)(r.li,{children:[`O botão fechar tem `,(0,g.jsx)(r.code,{children:`aria-label="Fechar notificação"`}),` (personalizável em `,(0,g.jsx)(r.code,{children:`closeLabel`}),`).`]}),`
`,(0,g.jsxs)(r.li,{children:[`Cor, borda e ícone vêm dos tokens `,(0,g.jsx)(r.code,{children:`--toast-font-color-*`}),` via `,(0,g.jsx)(r.code,{children:`currentColor`}),`.`]}),`
`]}),`
`,(0,g.jsx)(r.h2,{id:`propriedades`,children:`Propriedades`}),`
`,(0,g.jsx)(t,{of:u})]})}function h(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,g.jsx)(t,{...e,children:(0,g.jsx)(m,{...e})}):m(e)}var g;e((()=>{g=o(),s(),r(),f()}))();export{h as default};