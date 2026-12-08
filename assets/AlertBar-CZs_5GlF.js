import{i as e}from"./preload-helper-CxWOkEOm.js";import{a as t,c as n,l as r,r as i,x as a}from"./blocks-CjPgU4qw.js";import{t as o}from"./jsx-runtime-CvrI17ha.js";import{t as s}from"./mdx-react-shim-CJfu-y_o.js";import{ComAcao as c,ComIcone as l,Intencoes as u,Neutro as d,n as f,t as p}from"./AlertBar.stories-BMfK91Zm.js";function m(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...a(),...e.components};return(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(n,{of:p}),`
`,(0,g.jsx)(r.h1,{id:`alertbar`,children:`AlertBar`}),`
`,(0,g.jsx)(r.p,{children:`Faixa de aviso fixa no conteúdo, com uma linha de texto e uma ação opcional, que comunica o estado de uma tela ou seção.`}),`
`,(0,g.jsx)(r.h2,{id:`import`,children:`Import`}),`
`,(0,g.jsx)(r.pre,{children:(0,g.jsx)(r.code,{className:`language-tsx`,children:`import { AlertBar } from '@pedrohenriquevalentim/olist-ds';
`})}),`
`,(0,g.jsx)(r.h2,{id:`uso-básico`,children:`Uso básico`}),`
`,(0,g.jsx)(r.pre,{children:(0,g.jsx)(r.code,{className:`language-tsx`,children:`<AlertBar
  intent="warning"
  message="Seu certificado digital vence em 5 dias."
  action={<Link href="/certificado">Ver detalhes</Link>}
/>
`})}),`
`,(0,g.jsx)(i,{of:d}),`
`,(0,g.jsx)(r.h2,{id:`intenções`,children:`Intenções`}),`
`,(0,g.jsxs)(r.p,{children:[(0,g.jsx)(r.code,{children:`brand`}),`, `,(0,g.jsx)(r.code,{children:`neutral`}),`, `,(0,g.jsx)(r.code,{children:`informative`}),`, `,(0,g.jsx)(r.code,{children:`success`}),`, `,(0,g.jsx)(r.code,{children:`warning`}),` e `,(0,g.jsx)(r.code,{children:`error`}),`. A cor de fundo, do texto e da borda inferior de 2px vêm dos tokens `,(0,g.jsx)(r.code,{children:`--alert-bar-*`}),`.`]}),`
`,(0,g.jsx)(i,{of:u}),`
`,(0,g.jsx)(r.h2,{id:`com-ação`,children:`Com ação`}),`
`,(0,g.jsxs)(r.p,{children:[`Passe um `,(0,g.jsx)(r.code,{children:`Link`}),` ou `,(0,g.jsx)(r.code,{children:`Button`}),` em `,(0,g.jsx)(r.code,{children:`action`}),`. Ele fica alinhado à direita da faixa.`]}),`
`,(0,g.jsx)(i,{of:c}),`
`,(0,g.jsx)(r.h2,{id:`com-ícone`,children:`Com ícone`}),`
`,(0,g.jsxs)(r.p,{children:[(0,g.jsx)(r.code,{children:`icon`}),` aceita qualquer ReactNode. Use `,(0,g.jsx)(r.code,{children:`currentColor`}),` nos SVGs para herdar a cor da intenção.`]}),`
`,(0,g.jsx)(i,{of:l}),`
`,(0,g.jsx)(r.h2,{id:`quando-usar`,children:`Quando usar`}),`
`,(0,g.jsxs)(r.ul,{children:[`
`,(0,g.jsx)(r.li,{children:`Aviso persistente sobre a tela inteira ou uma seção (manutenção, pendência, novidade).`}),`
`,(0,g.jsx)(r.li,{children:`Feedback de status com ação direta, como "Reenviar" ou "Ver detalhes".`}),`
`]}),`
`,(0,g.jsx)(r.h2,{id:`quando-não-usar`,children:`Quando não usar`}),`
`,(0,g.jsxs)(r.ul,{children:[`
`,(0,g.jsx)(r.li,{children:`Confirmação passageira após uma ação: use Toast.`}),`
`,(0,g.jsx)(r.li,{children:`Erro de campo: use a mensagem do próprio input.`}),`
`,(0,g.jsx)(r.li,{children:`Decisão obrigatória: use AlertDialog.`}),`
`]}),`
`,(0,g.jsx)(r.h2,{id:`acessibilidade`,children:`Acessibilidade`}),`
`,(0,g.jsxs)(r.ul,{children:[`
`,(0,g.jsxs)(r.li,{children:[(0,g.jsx)(r.code,{children:`role="alert"`}),` apenas na intenção `,(0,g.jsx)(r.code,{children:`error`}),`.`]}),`
`,(0,g.jsxs)(r.li,{children:[(0,g.jsx)(r.code,{children:`role="status"`}),` nas demais intenções.`]}),`
`,(0,g.jsxs)(r.li,{children:[`O ícone é decorativo (`,(0,g.jsx)(r.code,{children:`aria-hidden`}),`).`]}),`
`,(0,g.jsx)(r.li,{children:`A mensagem ocupa uma única linha e é truncada com reticências se faltar espaço.`}),`
`]}),`
`,(0,g.jsx)(r.h2,{id:`propriedades`,children:`Propriedades`}),`
`,(0,g.jsx)(t,{of:d})]})}function h(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,g.jsx)(t,{...e,children:(0,g.jsx)(m,{...e})}):m(e)}var g;e((()=>{g=o(),s(),r(),f()}))();export{h as default};