import{a as e,i as t,s as n}from"./preload-helper-CxWOkEOm.js";import{lt as r}from"./iframe-DFjfHogP.js";import{t as i}from"./jsx-runtime-CvrI17ha.js";import{r as a,t as o}from"./Icon-CVAa5Ds2.js";import{n as s,t as c}from"./Dropdown-D9Ci0tB4.js";var l=e({Desabilitado:()=>b,Multi:()=>y,Playground:()=>_,Single:()=>v,__namedExportsOrder:()=>x,default:()=>h}),u,d,f,p,m,h,g,_,v,y,b,x,S=t((()=>{u=n(r(),1),s(),a(),d=i(),f=[{value:`recentes`,label:`Mais recentes`},{value:`antigos`,label:`Mais antigos`},{value:`maior-valor`,label:`Maior valor`},{value:`menor-valor`,label:`Menor valor`},{value:`nome-az`,label:`Nome (A-Z)`},{value:`nome-za`,label:`Nome (Z-A)`},{value:`indisponivel`,label:`Por relevância (indisponível)`,disabled:!0},{value:`cliente`,label:`Cliente`}],p=[{value:`pendente`,label:`Pendente`},{value:`aprovado`,label:`Aprovado`},{value:`enviado`,label:`Enviado`},{value:`entregue`,label:`Entregue`},{value:`cancelado`,label:`Cancelado`},{value:`devolvido`,label:`Devolvido`,disabled:!0}],m={Padrão:void 0,"chevron-down":(0,d.jsx)(o,{name:`chevron-down`,size:16,color:`currentColor`}),check:(0,d.jsx)(o,{name:`check`,size:16,color:`currentColor`})},h={title:`Components/Forms/Dropdown`,component:c,parameters:{layout:`centered`},decorators:[e=>(0,d.jsx)(`div`,{style:{minHeight:`20rem`,minWidth:`18rem`},children:(0,d.jsx)(e,{})})],argTypes:{variant:{control:`select`,options:[`single`,`multi`],description:"Define seleção única (`string`) ou múltipla (`string[]`, com Checkbox em cada item).",table:{defaultValue:{summary:`single`}}},"aria-label":{control:`text`,description:`Rótulo acessível obrigatório — o gatilho não tem label visível.`},placeholder:{control:`text`,description:`Texto exibido quando nada está selecionado.`,table:{defaultValue:{summary:`Selecionar`}}},disabled:{control:`boolean`,description:`Desabilita o gatilho.`,table:{defaultValue:{summary:`false`}}},chevronIcon:{control:{type:`select`},options:Object.keys(m),mapping:m,description:"Ícone de seta do gatilho. Deve usar `currentColor`. Usa o Icon interno por padrão."},checkIcon:{control:{type:`select`},options:Object.keys(m),mapping:m,description:`Ícone do item selecionado (variante single).`},options:{control:!1,description:"Lista de opções: `{ value, label, disabled? }`."},value:{control:!1,description:"Valor controlado: `string` (single) ou `string[]` (multi)."},defaultValue:{control:!1,description:`Valor inicial no modo não controlado.`},onChange:{action:`onChange`,description:`Disparado ao selecionar uma opção.`}}},g=e=>{let[t,n]=(0,u.useState)(``),[r,i]=(0,u.useState)([]);return e.variant===`multi`?(0,d.jsx)(c,{...e,value:r,onChange:t=>{i(t),e.onChange?.(t)}}):(0,d.jsx)(c,{...e,value:t,onChange:t=>{n(t),e.onChange?.(t)}})},_={render:e=>(0,d.jsx)(g,{...e}),args:{variant:`single`,"aria-label":`Ordenar por`,placeholder:`Ordenar por`,options:f,disabled:!1}},v={render:e=>(0,d.jsx)(g,{...e}),args:{variant:`single`,"aria-label":`Ordenar pedidos`,placeholder:`Ordenar por`,options:f}},y={render:e=>(0,d.jsx)(g,{...e}),args:{variant:`multi`,"aria-label":`Filtrar por status`,placeholder:`Status`,options:p}},b={render:e=>(0,d.jsxs)(`div`,{style:{display:`flex`,gap:`1rem`},children:[(0,d.jsx)(c,{...e,variant:`single`,"aria-label":`Ordenar (desabilitado)`}),(0,d.jsx)(c,{...e,variant:`multi`,"aria-label":`Status (desabilitado)`})]}),args:{placeholder:`Desabilitado`,options:p,disabled:!0}},x=[`Playground`,`Single`,`Multi`,`Desabilitado`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: args => <ControladoWrapper {...args as DropdownProps} />,
  args: {
    variant: 'single',
    'aria-label': 'Ordenar por',
    placeholder: 'Ordenar por',
    options: opcoesOrdenacao,
    disabled: false
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: args => <ControladoWrapper {...args as DropdownProps} />,
  args: {
    variant: 'single',
    'aria-label': 'Ordenar pedidos',
    placeholder: 'Ordenar por',
    options: opcoesOrdenacao
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: args => <ControladoWrapper {...args as DropdownProps} />,
  args: {
    variant: 'multi',
    'aria-label': 'Filtrar por status',
    placeholder: 'Status',
    options: opcoesStatus
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    gap: '1rem'
  }}>
      <Dropdown {...args as DropdownProps} variant="single" aria-label="Ordenar (desabilitado)" />
      <Dropdown {...args as DropdownProps} variant="multi" aria-label="Status (desabilitado)" />
    </div>,
  args: {
    placeholder: 'Desabilitado',
    options: opcoesStatus,
    disabled: true
  }
}`,...b.parameters?.docs?.source}}}}));S();export{b as Desabilitado,y as Multi,_ as Playground,v as Single,x as __namedExportsOrder,h as default,S as n,l as t};