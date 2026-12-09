import{i as e}from"./preload-helper-CxWOkEOm.js";import{a as t,c as n,l as r,n as i,r as a,x as o}from"./blocks-BPG5OKT9.js";import{t as s}from"./jsx-runtime-CvrI17ha.js";import{t as c}from"./mdx-react-shim-8fThL6ul.js";import{ComImagem as l,ComIniciais as u,ComNome as d,ListaDePessoas as f,Playground as p,n as m,t as h}from"./Avatar.stories-BtxkAUsP.js";function g(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(n,{of:h}),`
`,(0,v.jsx)(r.h1,{id:`avatar`,children:`Avatar`}),`
`,(0,v.jsx)(r.p,{children:`Representa uma pessoa ou conta com imagem ou iniciais, e opcionalmente o nome ao lado. Tem tamanho único (32px) e não é interativo.`}),`
`,(0,v.jsx)(r.h2,{id:`import`,children:`Import`}),`
`,(0,v.jsx)(r.pre,{children:(0,v.jsx)(r.code,{className:`language-tsx`,children:`import { Avatar } from '@pedrohenriquevalentim/olist-ds';
`})}),`
`,(0,v.jsx)(r.h2,{id:`uso-básico`,children:`Uso básico`}),`
`,(0,v.jsx)(r.pre,{children:(0,v.jsx)(r.code,{className:`language-tsx`,children:`<Avatar name="Maria Silva" src="/fotos/maria.png" />

{/* Sem src: exibe as iniciais "JS" */}
<Avatar name="João Pedro Souza" />

{/* Com o nome visível ao lado */}
<Avatar name="Maria Silva" src="/fotos/maria.png" showName />
`})}),`
`,(0,v.jsx)(r.h2,{id:`playground`,children:`Playground`}),`
`,(0,v.jsx)(a,{of:p}),`
`,(0,v.jsx)(t,{of:p}),`
`,(0,v.jsx)(r.h2,{id:`com-imagem`,children:`Com imagem`}),`
`,(0,v.jsx)(a,{of:l}),`
`,(0,v.jsx)(r.h2,{id:`com-iniciais`,children:`Com iniciais`}),`
`,(0,v.jsxs)(r.p,{children:[`As iniciais usam a primeira letra do primeiro e do último nome (máximo de 2, em maiúsculas). Também aparecem quando a imagem falha ao carregar. Use `,(0,v.jsx)(r.code,{children:`initials`}),` para sobrescrever.`]}),`
`,(0,v.jsx)(a,{of:u}),`
`,(0,v.jsx)(r.h2,{id:`com-nome`,children:`Com nome`}),`
`,(0,v.jsx)(a,{of:d}),`
`,(0,v.jsx)(r.h2,{id:`lista-de-pessoas`,children:`Lista de pessoas`}),`
`,(0,v.jsx)(a,{of:f}),`
`,(0,v.jsx)(r.h2,{id:`acessibilidade`,children:`Acessibilidade`}),`
`,(0,v.jsxs)(r.ul,{children:[`
`,(0,v.jsxs)(r.li,{children:[`Com imagem, o `,(0,v.jsx)(r.code,{children:`alt`}),` é o `,(0,v.jsx)(r.code,{children:`name`}),`; com `,(0,v.jsx)(r.code,{children:`showName`}),`, o `,(0,v.jsx)(r.code,{children:`alt`}),` fica vazio porque o nome já está visível.`]}),`
`,(0,v.jsxs)(r.li,{children:[`Sem imagem, as iniciais ficam `,(0,v.jsx)(r.code,{children:`aria-hidden`}),` e o círculo ganha `,(0,v.jsx)(r.code,{children:`role="img"`}),` com `,(0,v.jsx)(r.code,{children:`aria-label={name}`}),` (quando `,(0,v.jsx)(r.code,{children:`showName`}),` é falso).`]}),`
`,(0,v.jsxs)(r.li,{children:[`Não é focável. Para torná-lo clicável, envolva em um `,(0,v.jsx)(r.code,{children:`Button`}),` com `,(0,v.jsx)(r.code,{children:`aria-label`}),`.`]}),`
`,(0,v.jsx)(r.li,{children:`Contraste das iniciais sobre o fundo de marca acima de 4,5:1.`}),`
`]}),`
`,(0,v.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,v.jsx)(i,{of:h})]})}function _(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,v.jsx)(t,{...e,children:(0,v.jsx)(g,{...e})}):g(e)}var v;e((()=>{v=s(),c(),r(),m()}))();export{_ as default};