import{a as e,i as t,s as n}from"./preload-helper-CxWOkEOm.js";import{lt as r}from"./iframe-B4ssgMOS.js";import{t as i}from"./jsx-runtime-CvrI17ha.js";import{r as a,t as o}from"./Icon-DqUQE6IT.js";var s,c,l,u,d=t((()=>{s=`_chip_y22vf_7`,c=`_iconSlot_y22vf_129`,l=`_label_y22vf_169`,u={chip:s,iconSlot:c,label:l}})),f,p,m=t((()=>{r(),d(),a(),f=i(),p=({label:e,icon:t,selectedIcon:n,reserveIconSpace:r=!1,isSelected:i=!1,isDisabled:a=!1,onChange:s,className:c,onClick:l,...d})=>{let p=e=>{a||(s?.(!i),l?.(e))},m=i?n??(0,f.jsx)(o,{name:`check`,size:16}):t,h=i||t!=null||r;return(0,f.jsxs)(`button`,{type:`button`,role:`checkbox`,"aria-checked":i,"aria-label":e,"aria-disabled":a,disabled:a,"data-selected":i?`true`:void 0,"data-has-icon":h?`true`:void 0,className:[u.chip,c].filter(Boolean).join(` `),onClick:p,...d,children:[h&&(0,f.jsx)(`span`,{className:u.iconSlot,"aria-hidden":`true`,children:m}),(0,f.jsx)(`span`,{className:u.label,children:e})]})},p.__docgenInfo={description:``,methods:[],displayName:`Chip`,props:{label:{required:!0,tsType:{name:`string`},description:``},icon:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:`Ícone exibido quando o chip NÃO está selecionado (ex.: ícone de filtro). Opcional.`},selectedIcon:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:`Ícone exibido quando o chip está selecionado. Padrão: check.`},reserveIconSpace:{required:!1,tsType:{name:`boolean`},description:`Reserva o espaço do ícone mesmo sem ícone visível, evitando mudar a largura ao alternar a seleção.`,defaultValue:{value:`false`,computed:!1}},isSelected:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},isDisabled:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},onChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(isSelected: boolean) => void`,signature:{arguments:[{type:{name:`boolean`},name:`isSelected`}],return:{name:`void`}}},description:``}},composes:[`Omit`]}})),h=e({EspacoReservado:()=>C,Estados:()=>b,FiltroComIcone:()=>S,GrupoDeFiltros:()=>x,Playground:()=>y,__namedExportsOrder:()=>w,default:()=>v}),g,_,v,y,b,x,S,C,w,T=t((()=>{g=n(r(),1),m(),a(),_=i(),v={title:`Components/Display & Feedback/Chip`,component:p,parameters:{layout:`centered`},argTypes:{label:{control:`text`,description:`Texto exibido no chip.`},isSelected:{control:`boolean`,description:`Define se o chip está selecionado (marcado).`,table:{defaultValue:{summary:`false`}}},isDisabled:{control:`boolean`,description:`Desabilita o chip, impedindo interações.`,table:{defaultValue:{summary:`false`}}},icon:{control:!1,description:`Ícone (ReactNode) exibido quando o chip NÃO está selecionado, por exemplo o ícone de filtro. Opcional.`},selectedIcon:{control:!1,description:`Ícone (ReactNode) exibido quando o chip está selecionado. Padrão: check. Opcional.`},reserveIconSpace:{control:`boolean`,description:`Reserva o espaço do ícone mesmo quando desmarcado, para que alternar a seleção não mude a largura do chip nem desloque o texto.`,table:{defaultValue:{summary:`false`}}},onChange:{action:`alterado`,description:`Callback disparado ao alternar o estado do chip. Recebe o novo valor booleano.`}}},y={args:{label:`Categoria`}},b={render:()=>(0,_.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`12px`,alignItems:`flex-start`},children:[{label:`Habilitado`,props:{}},{label:`Selecionado`,props:{isSelected:!0}},{label:`Desabilitado`,props:{isDisabled:!0}},{label:`Desabilitado + selecionado`,props:{isSelected:!0,isDisabled:!0}}].map(({label:e,props:t})=>(0,_.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`12px`},children:[(0,_.jsx)(`span`,{style:{fontSize:`12px`,color:`#8f8d85`,width:`168px`,fontFamily:`Plus Jakarta Sans, sans-serif`},children:e}),(0,_.jsx)(p,{label:`Placeholder text`,...t})]},e))}),parameters:{layout:`padded`}},x={name:`Grupo de filtros`,render:()=>{let e=[`Eletrônicos`,`Roupas`,`Casa`,`Esportes`,`Livros`],[t,n]=(0,g.useState)([`Eletrônicos`]),r=e=>{n(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e])};return(0,_.jsx)(`div`,{style:{display:`flex`,gap:`8px`,flexWrap:`wrap`},children:e.map(e=>(0,_.jsx)(p,{label:e,isSelected:t.includes(e),onChange:()=>r(e)},e))})},parameters:{layout:`padded`,docs:{description:{story:`Caso de uso típico: grupo de chips para seleção múltipla de filtros.`}}}},S={name:`Filtro com ícone quando desmarcado`,render:()=>{let[e,t]=(0,g.useState)(!1);return(0,_.jsx)(p,{label:`Filtros`,icon:(0,_.jsx)(o,{name:`filter`,size:16}),isSelected:e,onChange:t})},parameters:{docs:{description:{story:"O ícone de filtro aparece desmarcado e é trocado pelo check ao selecionar (ou por `selectedIcon`). A largura do chip não muda."}}}},C={name:`Espaço do ícone reservado`,render:()=>{let[e,t]=(0,g.useState)(!1);return(0,_.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`0.75rem`,alignItems:`flex-start`},children:[(0,_.jsx)(p,{label:`Com reserva`,reserveIconSpace:!0,isSelected:e,onChange:t}),(0,_.jsx)(p,{label:`Sem reserva (a largura muda)`,isSelected:e,onChange:t})]})},parameters:{layout:`padded`,docs:{description:{story:"Com `reserveIconSpace` o slot do ícone fica reservado ao desmarcar: largura e posição do texto permanecem iguais."}}}},w=[`Playground`,`Estados`,`GrupoDeFiltros`,`FiltroComIcone`,`EspacoReservado`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Categoria'
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    alignItems: 'flex-start'
  }}>
      {[{
      label: 'Habilitado',
      props: {}
    }, {
      label: 'Selecionado',
      props: {
        isSelected: true
      }
    }, {
      label: 'Desabilitado',
      props: {
        isDisabled: true
      }
    }, {
      label: 'Desabilitado + selecionado',
      props: {
        isSelected: true,
        isDisabled: true
      }
    }].map(({
      label,
      props
    }) => <div key={label} style={{
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    }}>
          <span style={{
        fontSize: '12px',
        color: '#8f8d85',
        width: '168px',
        fontFamily: 'Plus Jakarta Sans, sans-serif'
      }}>{label}</span>
          <Chip label="Placeholder text" {...props} />
        </div>)}
    </div>,
  parameters: {
    layout: 'padded'
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Grupo de filtros',
  render: () => {
    const categorias = ['Eletrônicos', 'Roupas', 'Casa', 'Esportes', 'Livros'];
    const [selecionados, setSelecionados] = useState<string[]>(['Eletrônicos']);
    const toggle = (cat: string) => {
      setSelecionados(prev => prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]);
    };
    return <div style={{
      display: 'flex',
      gap: '8px',
      flexWrap: 'wrap'
    }}>
        {categorias.map(cat => <Chip key={cat} label={cat} isSelected={selecionados.includes(cat)} onChange={() => toggle(cat)} />)}
      </div>;
  },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Caso de uso típico: grupo de chips para seleção múltipla de filtros.'
      }
    }
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Filtro com ícone quando desmarcado',
  render: () => {
    const [selecionado, setSelecionado] = useState(false);
    return <Chip label="Filtros" icon={<Icon name="filter" size={16} />} isSelected={selecionado} onChange={setSelecionado} />;
  },
  parameters: {
    docs: {
      description: {
        story: 'O ícone de filtro aparece desmarcado e é trocado pelo check ao selecionar (ou por \`selectedIcon\`). A largura do chip não muda.'
      }
    }
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Espaço do ícone reservado',
  render: () => {
    const [selecionado, setSelecionado] = useState(false);
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '0.75rem',
      alignItems: 'flex-start'
    }}>
        <Chip label="Com reserva" reserveIconSpace isSelected={selecionado} onChange={setSelecionado} />
        <Chip label="Sem reserva (a largura muda)" isSelected={selecionado} onChange={setSelecionado} />
      </div>;
  },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Com \`reserveIconSpace\` o slot do ícone fica reservado ao desmarcar: largura e posição do texto permanecem iguais.'
      }
    }
  }
}`,...C.parameters?.docs?.source}}}}));T();export{C as EspacoReservado,b as Estados,S as FiltroComIcone,x as GrupoDeFiltros,y as Playground,w as __namedExportsOrder,v as default,T as n,h as t};