import{i as e}from"./preload-helper-CxWOkEOm.js";import{a as t,c as n,l as r,r as i,x as a}from"./blocks-BPG5OKT9.js";import{t as o}from"./jsx-runtime-CvrI17ha.js";import{t as s}from"./mdx-react-shim-8fThL6ul.js";import{ComAcoesEmLote as c,ComSelecao as l,Default as u,Grande as d,Pequena as f,n as p,t as m}from"./Table.stories-BXVeY9yz.js";function h(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...a(),...e.components};return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(n,{of:m}),`
`,(0,_.jsx)(r.h1,{id:`table`,children:`Table`}),`
`,(0,_.jsx)(r.p,{children:`Tabela de dados com cabeçalho, linhas e células, ordenação por coluna, seleção controlada e barra de ações em lote. Use para listar registros comparáveis em colunas, como pedidos, produtos e clientes.`}),`
`,(0,_.jsx)(r.p,{children:`A primeira versão não inclui toolbar, status pill, gerenciador de colunas nem estado de carregamento.`}),`
`,(0,_.jsx)(r.h2,{id:`import`,children:`Import`}),`
`,(0,_.jsx)(r.pre,{children:(0,_.jsx)(r.code,{className:`language-tsx`,children:`import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableHeadCell,
  TableCell,
} from '@pedrohenriquevalentim/olist-ds';
`})}),`
`,(0,_.jsx)(r.h2,{id:`uso-básico`,children:`Uso básico`}),`
`,(0,_.jsx)(r.pre,{children:(0,_.jsx)(r.code,{className:`language-tsx`,children:`<Table aria-label="Pedidos recentes">
  <TableHead>
    <TableHeadCell>Pedido</TableHeadCell>
    <TableHeadCell>Cliente</TableHeadCell>
  </TableHead>
  <TableBody>
    <TableRow>
      <TableCell>#1001</TableCell>
      <TableCell>Ana Souza</TableCell>
    </TableRow>
  </TableBody>
</Table>
`})}),`
`,(0,_.jsx)(r.h2,{id:`playground`,children:`Playground`}),`
`,(0,_.jsx)(i,{of:u}),`
`,(0,_.jsx)(t,{of:u}),`
`,(0,_.jsx)(r.h2,{id:`tamanhos`,children:`Tamanhos`}),`
`,(0,_.jsxs)(r.p,{children:[`A prop `,(0,_.jsx)(r.code,{children:`size`}),` define a altura das linhas: `,(0,_.jsx)(r.code,{children:`small`}),` (32px), `,(0,_.jsx)(r.code,{children:`medium`}),` (36px) e `,(0,_.jsx)(r.code,{children:`big`}),` (40px).`]}),`
`,(0,_.jsx)(i,{of:f}),`
`,(0,_.jsx)(i,{of:d}),`
`,(0,_.jsx)(r.h2,{id:`ordenação`,children:`Ordenação`}),`
`,(0,_.jsxs)(r.p,{children:[`Use `,(0,_.jsx)(r.code,{children:`sortable`}),`, `,(0,_.jsx)(r.code,{children:`sortDirection`}),` (`,(0,_.jsx)(r.code,{children:`asc`}),`, `,(0,_.jsx)(r.code,{children:`desc`}),` ou `,(0,_.jsx)(r.code,{children:`none`}),`) e `,(0,_.jsx)(r.code,{children:`onSort`}),` em `,(0,_.jsx)(r.code,{children:`TableHeadCell`}),`. O estado de ordenação e a ordem dos dados ficam com quem usa.`]}),`
`,(0,_.jsx)(r.h2,{id:`seleção-e-ações-em-lote`,children:`Seleção e ações em lote`}),`
`,(0,_.jsxs)(r.p,{children:[`A seleção é controlada: passe `,(0,_.jsx)(r.code,{children:`selectable`}),`, `,(0,_.jsx)(r.code,{children:`selectedIds`}),`, `,(0,_.jsx)(r.code,{children:`rowIds`}),` (todos os ids visíveis) e `,(0,_.jsx)(r.code,{children:`onSelectionChange`}),`. Cada `,(0,_.jsx)(r.code,{children:`TableRow`}),` recebe seu `,(0,_.jsx)(r.code,{children:`rowId`}),`. O checkbox do cabeçalho seleciona todos e fica indeterminado na seleção parcial.`]}),`
`,(0,_.jsxs)(r.p,{children:[`Com `,(0,_.jsx)(r.code,{children:`bulkActions`}),`, a barra com a contagem e as ações aparece quando há linhas selecionadas.`]}),`
`,(0,_.jsx)(i,{of:l}),`
`,(0,_.jsx)(i,{of:c}),`
`,(0,_.jsx)(r.h2,{id:`acessibilidade`,children:`Acessibilidade`}),`
`,(0,_.jsxs)(r.ul,{children:[`
`,(0,_.jsxs)(r.li,{children:[`Usa `,(0,_.jsx)(r.code,{children:`table`}),` semântico, com `,(0,_.jsx)(r.code,{children:`scope="col"`}),` nos cabeçalhos.`]}),`
`,(0,_.jsxs)(r.li,{children:[`Cabeçalho ordenável tem um botão (Enter e Espaço) e `,(0,_.jsx)(r.code,{children:`aria-sort`}),` com `,(0,_.jsx)(r.code,{children:`ascending`}),`, `,(0,_.jsx)(r.code,{children:`descending`}),` ou `,(0,_.jsx)(r.code,{children:`none`}),`.`]}),`
`,(0,_.jsxs)(r.li,{children:[`Linha selecionada recebe `,(0,_.jsx)(r.code,{children:`aria-selected="true"`}),`.`]}),`
`,(0,_.jsx)(r.li,{children:`O checkbox "Selecionar todos" usa o estado indeterminado na seleção parcial.`}),`
`,(0,_.jsxs)(r.li,{children:[`A barra de ações em lote é uma `,(0,_.jsx)(r.code,{children:`region`}),` com `,(0,_.jsx)(r.code,{children:`aria-live="polite"`}),` e anuncia a contagem.`]}),`
`,(0,_.jsxs)(r.li,{children:[`Informe `,(0,_.jsx)(r.code,{children:`aria-label`}),` na tabela e `,(0,_.jsx)(r.code,{children:`selectLabel`}),` em cada linha para nomes claros.`]}),`
`]}),`
`,(0,_.jsx)(r.h2,{id:`quando-não-usar`,children:`Quando não usar`}),`
`,(0,_.jsxs)(r.ul,{children:[`
`,(0,_.jsx)(r.li,{children:`Poucos itens simples, sem colunas: use List.`}),`
`,(0,_.jsx)(r.li,{children:`Resumo ou comparação visual: use Chart ou KPI Strip.`}),`
`,(0,_.jsx)(r.li,{children:`Layout de formulário: use os inputs diretamente.`}),`
`]})]})}function g(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,_.jsx)(t,{...e,children:(0,_.jsx)(h,{...e})}):h(e)}var _;e((()=>{_=o(),s(),r(),p()}))();export{g as default};