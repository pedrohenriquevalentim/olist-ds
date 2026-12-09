import{i as e}from"./preload-helper-CxWOkEOm.js";import{a as t,c as n,l as r,r as i,x as a}from"./blocks-BPG5OKT9.js";import{t as o}from"./jsx-runtime-CvrI17ha.js";import{t as s}from"./mdx-react-shim-8fThL6ul.js";import{Aberto as c,Compacto as l,Expandido as u,ProdutoAtualPorProduto as d,SemLegenda as f,n as p,t as m}from"./ProductSwitch.stories-5QRw91bI.js";function h(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(n,{of:m}),`
`,(0,_.jsx)(r.h1,{id:`productswitch`,children:`ProductSwitch`}),`
`,(0,_.jsx)(r.p,{children:`Seletor de produto do menu global. Mostra o produto Olist em uso e, ao ser acionado, abre o Product Launcher para trocar de produto ou conhecer os que ainda não foram ativados.`}),`
`,(0,_.jsx)(r.p,{children:`Para trocar de empresa, loja ou conta use o Context Switch. Para navegar dentro de um produto use ItensMenuGlobal ou Tabs.`}),`
`,(0,_.jsx)(r.h2,{id:`import`,children:`Import`}),`
`,(0,_.jsx)(r.pre,{children:(0,_.jsx)(r.code,{className:`language-tsx`,children:`import { ProductSwitch } from '@pedrohenriquevalentim/olist-ds';
`})}),`
`,(0,_.jsx)(r.h2,{id:`uso-básico`,children:`Uso básico`}),`
`,(0,_.jsx)(r.pre,{children:(0,_.jsx)(r.code,{className:`language-tsx`,children:`<ProductSwitch
  produtoAtual="erp"
  produtosContratados={['erp', 'hub', 'pdv']}
  produtosNaoAtivados={[{ id: 'credito', href: 'https://exemplo.com/credito' }]}
  onSelecionarProduto={(id) => navegarPara(id)}
/>
`})}),`
`,(0,_.jsx)(r.h2,{id:`playground`,children:`Playground`}),`
`,(0,_.jsx)(i,{of:u}),`
`,(0,_.jsx)(t,{of:u}),`
`,(0,_.jsx)(r.h2,{id:`modos`,children:`Modos`}),`
`,(0,_.jsxs)(r.ul,{children:[`
`,(0,_.jsxs)(r.li,{children:[(0,_.jsx)(r.strong,{children:`Expandido`}),` (232x52): ícone, legenda "Produtos Olist" e nome. O launcher abre abaixo.`]}),`
`,(0,_.jsxs)(r.li,{children:[(0,_.jsx)(r.strong,{children:`Compacto`}),` (40px): só o ícone. O launcher abre à direita.`]}),`
`,(0,_.jsxs)(r.li,{children:[(0,_.jsx)(r.strong,{children:`Sem legenda`}),`: com `,(0,_.jsx)(r.code,{children:`mostrarLegenda={false}`}),` o nome fica centralizado.`]}),`
`]}),`
`,(0,_.jsx)(i,{of:l}),`
`,(0,_.jsx)(i,{of:f}),`
`,(0,_.jsx)(r.h2,{id:`launcher`,children:`Launcher`}),`
`,(0,_.jsx)(r.p,{children:`O painel de 360px tem três partes:`}),`
`,(0,_.jsxs)(r.ol,{children:[`
`,(0,_.jsxs)(r.li,{children:[(0,_.jsx)(r.strong,{children:`Hero`}),`: produto em uso, não clicável, com o selo "Em uso" e `,(0,_.jsx)(r.code,{children:`aria-current="true"`}),`.`]}),`
`,(0,_.jsxs)(r.li,{children:[(0,_.jsx)(r.strong,{children:`Tiles`}),`: produtos contratados. Clicar troca de produto (`,(0,_.jsx)(r.code,{children:`onSelecionarProduto`}),`) e fecha o launcher.`]}),`
`,(0,_.jsxs)(r.li,{children:[(0,_.jsx)(r.strong,{children:`Linhas`}),`: produtos não ativados. O botão "Conhecer" abre o `,(0,_.jsx)(r.code,{children:`href`}),` em nova aba (`,(0,_.jsx)(r.code,{children:`noopener noreferrer`}),`) e mantém o launcher aberto.`]}),`
`]}),`
`,(0,_.jsx)(i,{of:c}),`
`,(0,_.jsx)(r.h2,{id:`produto-atual-por-produto`,children:`Produto atual por produto`}),`
`,(0,_.jsx)(i,{of:d}),`
`,(0,_.jsx)(r.h2,{id:`controlado-ou-não-controlado`,children:`Controlado ou não controlado`}),`
`,(0,_.jsxs)(r.p,{children:[`Sem `,(0,_.jsx)(r.code,{children:`open`}),`, o componente gerencia a abertura sozinho (`,(0,_.jsx)(r.code,{children:`defaultOpen`}),` define o estado inicial). Com `,(0,_.jsx)(r.code,{children:`open`}),` e `,(0,_.jsx)(r.code,{children:`onOpenChange`}),` a abertura fica sob controle de quem usa.`]}),`
`,(0,_.jsx)(r.pre,{children:(0,_.jsx)(r.code,{className:`language-tsx`,children:`const [aberto, setAberto] = useState(false);
<ProductSwitch {...props} open={aberto} onOpenChange={setAberto} />
`})}),`
`,(0,_.jsx)(r.h2,{id:`acessibilidade`,children:`Acessibilidade`}),`
`,(0,_.jsxs)(r.ul,{children:[`
`,(0,_.jsxs)(r.li,{children:[`Gatilho com `,(0,_.jsx)(r.code,{children:`aria-haspopup="dialog"`}),`, `,(0,_.jsx)(r.code,{children:`aria-expanded`}),` e nome `,(0,_.jsx)(r.code,{children:`Produtos Olist, {produto}`}),`.`]}),`
`,(0,_.jsxs)(r.li,{children:[`Painel com `,(0,_.jsx)(r.code,{children:`role="dialog"`}),` e `,(0,_.jsx)(r.code,{children:`aria-label="Produtos Olist"`}),`.`]}),`
`,(0,_.jsx)(r.li,{children:`Ao abrir, o foco vai para o primeiro tile (ou o primeiro botão "Conhecer", se não houver tiles). Ao fechar, volta ao gatilho.`}),`
`,(0,_.jsxs)(r.li,{children:[(0,_.jsx)(r.code,{children:`Enter`}),` e `,(0,_.jsx)(r.code,{children:`Espaço`}),` abrem; setas, `,(0,_.jsx)(r.code,{children:`Home`}),` e `,(0,_.jsx)(r.code,{children:`End`}),` navegam entre tiles e linhas; `,(0,_.jsx)(r.code,{children:`Tab`}),` percorre os itens; `,(0,_.jsx)(r.code,{children:`Escape`}),` fecha; clique fora fecha.`]}),`
`,(0,_.jsxs)(r.li,{children:[`Botões "Conhecer" têm `,(0,_.jsx)(r.code,{children:`aria-label`}),` com "(abre em nova aba)".`]}),`
`]})]})}function g(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,_.jsx)(t,{...e,children:(0,_.jsx)(h,{...e})}):h(e)}var _;e((()=>{_=o(),s(),r(),p()}))();export{g as default};