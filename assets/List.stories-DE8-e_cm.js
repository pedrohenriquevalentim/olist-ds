import{a as e,i as t,s as n}from"./preload-helper-CxWOkEOm.js";import{lt as r}from"./iframe-B4ssgMOS.js";import{t as i}from"./jsx-runtime-CvrI17ha.js";import{n as a,t as o}from"./List-BRNYA8Hh.js";var s=e({Autocomplete:()=>S,ComDescricao:()=>b,ComIcone:()=>y,Desabilitado:()=>w,Multipla:()=>x,Playground:()=>_,Rolagem:()=>C,Simples:()=>v,__namedExportsOrder:()=>T,default:()=>h}),c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E=t((()=>{c=n(r(),1),a(),l=i(),u=(0,l.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,"aria-hidden":`true`,children:(0,l.jsx)(`path`,{d:`M4 9l1-5h14l1 5M5 9v10h14V9M9 19v-5h6v5`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinejoin:`round`})}),d=[{value:`pedidos`,label:`Pedidos`},{value:`produtos`,label:`Produtos`},{value:`estoque`,label:`Estoque`},{value:`financeiro`,label:`Financeiro`},{value:`relatorios`,label:`Relatórios`,disabled:!0}],f=[{value:`matriz`,label:`Loja Matriz`,icon:u},{value:`centro`,label:`Loja Centro`,icon:u},{value:`online`,label:`Loja Online`,icon:u},{value:`outlet`,label:`Outlet`,icon:u,disabled:!0}],p=[{value:`ana`,label:`Ana Souza`,description:`Administradora`},{value:`bruno`,label:`Bruno Lima`,description:`Financeiro`},{value:`carla`,label:`Carla Dias`,description:`Atendimento`},{value:`diego`,label:`Diego Rocha`,description:`Acesso suspenso`,disabled:!0}],m=[`São Paulo`,`Rio de Janeiro`,`Belo Horizonte`,`Curitiba`,`Porto Alegre`,`Salvador`,`Recife`,`Fortaleza`,`Brasília`,`Goiânia`,`Manaus`,`Belém`].map(e=>({value:e.toLowerCase().replace(/\s+/g,`-`),label:e})),h={title:`Components/Overlay/List`,component:o,parameters:{layout:`centered`},argTypes:{items:{control:`object`,description:"Opções: `{ value, label, icon?, description?, disabled? }`."},multiple:{control:`boolean`,description:"Seleção múltipla: `aria-multiselectable`, Checkbox por item e `value`/`onChange` com array.",table:{defaultValue:{summary:`false`}}},autocomplete:{control:`boolean`,description:`Modo de busca. O pai filtra os itens; a lista apenas ajusta o estilo.`,table:{defaultValue:{summary:`false`}}},activeIndex:{control:`number`,description:`Índice do item ativo quando o pai controla a navegação (foco no campo). Se omitido, a lista é focável e navega por setas.`},maxVisibleItems:{control:`number`,description:`Itens visíveis antes da rolagem.`,table:{defaultValue:{summary:`10`}}},elevated:{control:`boolean`,description:`Aplica fundo, raio e sombra de popover. Desative se o pai já tem sombra.`,table:{defaultValue:{summary:`true`}}},emptyMessage:{control:`text`,description:`Mensagem exibida sem itens.`},value:{control:!1,description:"`string` (única) ou `string[]` (múltipla)."},onChange:{action:`alterado`,description:`Disparado ao selecionar um item.`}}},g=({children:e})=>(0,l.jsx)(`div`,{style:{width:`16rem`},children:e}),_={args:{items:d,"aria-label":`Módulos`},render:e=>{let[t,n]=(0,c.useState)(e.multiple?[]:void 0);return(0,l.jsx)(g,{children:(0,l.jsx)(o,{...e,items:e.items,multiple:e.multiple,value:t,onChange:e=>n(e)})})}},v={render:()=>{let[e,t]=(0,c.useState)(`produtos`);return(0,l.jsx)(g,{children:(0,l.jsx)(o,{"aria-label":`Módulos`,items:d,value:e,onChange:t})})}},y={name:`Com ícone`,render:()=>{let[e,t]=(0,c.useState)(`matriz`);return(0,l.jsx)(g,{children:(0,l.jsx)(o,{"aria-label":`Lojas`,items:f,value:e,onChange:t})})}},b={name:`Com descrição`,render:()=>{let[e,t]=(0,c.useState)(`ana`);return(0,l.jsx)(g,{children:(0,l.jsx)(o,{"aria-label":`Pessoas`,items:p,value:e,onChange:t})})}},x={name:`Múltipla`,render:()=>{let[e,t]=(0,c.useState)([`pedidos`,`estoque`]);return(0,l.jsx)(g,{children:(0,l.jsx)(o,{"aria-label":`Módulos`,multiple:!0,items:d,value:e,onChange:t})})}},S={render:()=>{let[e,t]=(0,c.useState)(``),[n,r]=(0,c.useState)(),i=m.filter(t=>t.label.toLowerCase().includes(e.toLowerCase()));return(0,l.jsxs)(g,{children:[(0,l.jsx)(`input`,{"aria-label":`Buscar cidade`,placeholder:`Buscar cidade`,value:e,onChange:e=>t(e.target.value),style:{width:`100%`,boxSizing:`border-box`,marginBottom:`0.5rem`}}),(0,l.jsx)(o,{autocomplete:!0,"aria-label":`Cidades`,items:i,value:n,onChange:r,maxVisibleItems:5,emptyMessage:`Nenhuma cidade encontrada`})]})}},C={render:()=>{let[e,t]=(0,c.useState)();return(0,l.jsx)(g,{children:(0,l.jsx)(o,{"aria-label":`Cidades`,items:m,value:e,onChange:t,maxVisibleItems:5})})}},w={render:()=>(0,l.jsx)(g,{children:(0,l.jsx)(o,{"aria-label":`Módulos indisponíveis`,items:d.map(e=>({...e,disabled:!0})),value:`pedidos`})})},T=[`Playground`,`Simples`,`ComIcone`,`ComDescricao`,`Multipla`,`Autocomplete`,`Rolagem`,`Desabilitado`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    items: modulos,
    'aria-label': 'Módulos'
  },
  render: args => {
    const [valor, setValor] = useState<string | string[] | undefined>(args.multiple ? [] : undefined);
    return <Caixa>
        <List {...args as object} items={args.items} multiple={args.multiple as true} value={valor as string[]} onChange={v => setValor(v as string | string[])} />
      </Caixa>;
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [valor, setValor] = useState('produtos');
    return <Caixa>
        <List aria-label="Módulos" items={modulos} value={valor} onChange={setValor} />
      </Caixa>;
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Com ícone',
  render: () => {
    const [valor, setValor] = useState('matriz');
    return <Caixa>
        <List aria-label="Lojas" items={lojas} value={valor} onChange={setValor} />
      </Caixa>;
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Com descrição',
  render: () => {
    const [valor, setValor] = useState('ana');
    return <Caixa>
        <List aria-label="Pessoas" items={contas} value={valor} onChange={setValor} />
      </Caixa>;
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Múltipla',
  render: () => {
    const [valor, setValor] = useState<string[]>(['pedidos', 'estoque']);
    return <Caixa>
        <List aria-label="Módulos" multiple items={modulos} value={valor} onChange={setValor} />
      </Caixa>;
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [busca, setBusca] = useState('');
    const [valor, setValor] = useState<string | undefined>();
    const filtradas = cidades.filter(c => c.label.toLowerCase().includes(busca.toLowerCase()));
    return <Caixa>
        <input aria-label="Buscar cidade" placeholder="Buscar cidade" value={busca} onChange={e => setBusca(e.target.value)} style={{
        width: '100%',
        boxSizing: 'border-box',
        marginBottom: '0.5rem'
      }} />
        <List autocomplete aria-label="Cidades" items={filtradas} value={valor} onChange={setValor} maxVisibleItems={5} emptyMessage="Nenhuma cidade encontrada" />
      </Caixa>;
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [valor, setValor] = useState<string | undefined>();
    return <Caixa>
        <List aria-label="Cidades" items={cidades} value={valor} onChange={setValor} maxVisibleItems={5} />
      </Caixa>;
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => <Caixa>
      <List aria-label="Módulos indisponíveis" items={modulos.map(m => ({
      ...m,
      disabled: true
    }))} value="pedidos" />
    </Caixa>
}`,...w.parameters?.docs?.source}}}}));E();export{S as Autocomplete,b as ComDescricao,y as ComIcone,w as Desabilitado,x as Multipla,_ as Playground,C as Rolagem,v as Simples,T as __namedExportsOrder,h as default,E as n,s as t};