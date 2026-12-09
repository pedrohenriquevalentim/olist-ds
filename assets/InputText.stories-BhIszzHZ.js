import{a as e,i as t,s as n}from"./preload-helper-CxWOkEOm.js";import{lt as r}from"./iframe-B4ssgMOS.js";import{t as i}from"./jsx-runtime-CvrI17ha.js";import{r as a,t as o}from"./Icon-DqUQE6IT.js";import{n as s,t as c}from"./InputText-CkiYggq7.js";var l=e({Estados:()=>h,Playground:()=>m,Variantes:()=>g,__namedExportsOrder:()=>_,default:()=>f}),u,d,f,p,m,h,g,_,v=t((()=>{u=n(r(),1),s(),a(),d=i(),f={title:`Components/Forms/InputText`,component:c,parameters:{docs:{description:{component:`Campo de texto de linha única com suporte a label, ícone de lead, tooltip, texto de suporte e estados de validação (success, error, disabled).`}}},argTypes:{label:{control:`text`,description:`Texto do label acima do campo`},placeholder:{control:`text`,description:`Texto exibido quando o campo está vazio`},leadIcon:{control:{type:`select`},options:[`nenhum`,`mail`,`profile`],mapping:{nenhum:void 0,mail:(0,d.jsx)(o,{name:`mail`,size:16,color:`currentColor`}),profile:(0,d.jsx)(o,{name:`profile`,size:16,color:`currentColor`})},description:`Ícone à esquerda dentro do campo (ReactNode)`},hasSupport:{control:`boolean`,description:`Exibe o texto de suporte abaixo do campo`},supportText:{control:`text`,description:`Texto de suporte`},hasTooltip:{control:`boolean`,description:`Exibe o ícone de informação ao lado do label`},tooltipText:{control:`text`,description:`Conteúdo acessível do tooltip`},isSuccess:{control:`boolean`,description:`Estado de sucesso — destaca o campo em verde`},isError:{control:`boolean`,description:`Estado de erro — destaca o campo em vermelho`},isDisabled:{control:`boolean`,description:`Desabilita o campo`}}},p=e=>{let[t,n]=(0,u.useState)(``);return(0,d.jsx)(c,{...e,value:t,onChange:n})},m={name:`Playground`,render:e=>(0,d.jsx)(p,{...e}),args:{label:`Label text`,placeholder:`Placeholder text`,hasSupport:!0,supportText:`Support text`}},h={render:()=>(0,d.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`1.5rem`,maxWidth:`22.5rem`},children:[(0,d.jsx)(c,{label:`Enabled`,placeholder:`Placeholder text`,hasSupport:!0,supportText:`Support text`}),(0,d.jsx)(c,{label:`Preenchido`,placeholder:`Placeholder text`,value:`Filled text`,hasSupport:!0,supportText:`Support text`}),(0,d.jsx)(c,{label:`Success`,placeholder:`Placeholder text`,value:`Filled text`,isSuccess:!0,hasSupport:!0,supportText:`Valor confirmado`}),(0,d.jsx)(c,{label:`Error`,placeholder:`Placeholder text`,value:`Filled text`,isError:!0,hasSupport:!0,supportText:`Valor inválido`}),(0,d.jsx)(c,{label:`Disabled`,placeholder:`Placeholder text`,isDisabled:!0,hasSupport:!0,supportText:`Campo indisponível`})]}),parameters:{layout:`padded`}},g={render:()=>(0,d.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`1.5rem`,maxWidth:`22.5rem`},children:[(0,d.jsx)(c,{label:`Sem extras`,placeholder:`Placeholder text`}),(0,d.jsx)(c,{label:`Com ícone`,placeholder:`seu@email.com`,leadIcon:(0,d.jsx)(o,{name:`mail`,size:16,color:`currentColor`}),hasSupport:!0,supportText:`Support text`}),(0,d.jsx)(c,{label:`Com tooltip`,placeholder:`Placeholder text`,hasTooltip:!0,tooltipText:`Informe o CNPJ sem pontuação`,hasSupport:!0,supportText:`Support text`}),(0,d.jsx)(c,{label:`Com ícone e tooltip`,placeholder:`Placeholder text`,leadIcon:(0,d.jsx)(o,{name:`profile`,size:16,color:`currentColor`}),hasTooltip:!0,tooltipText:`Informação adicional`,hasSupport:!0,supportText:`Support text`})]}),parameters:{layout:`padded`}},_=[`Playground`,`Estados`,`Variantes`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Playground',
  render: args => <ControlledTemplate {...args} />,
  args: {
    label: 'Label text',
    placeholder: 'Placeholder text',
    hasSupport: true,
    supportText: 'Support text'
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
    maxWidth: '22.5rem'
  }}>
      <InputText label="Enabled" placeholder="Placeholder text" hasSupport supportText="Support text" />
      <InputText label="Preenchido" placeholder="Placeholder text" value="Filled text" hasSupport supportText="Support text" />
      <InputText label="Success" placeholder="Placeholder text" value="Filled text" isSuccess hasSupport supportText="Valor confirmado" />
      <InputText label="Error" placeholder="Placeholder text" value="Filled text" isError hasSupport supportText="Valor inválido" />
      <InputText label="Disabled" placeholder="Placeholder text" isDisabled hasSupport supportText="Campo indisponível" />
    </div>,
  parameters: {
    layout: 'padded'
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
    maxWidth: '22.5rem'
  }}>
      <InputText label="Sem extras" placeholder="Placeholder text" />
      <InputText label="Com ícone" placeholder="seu@email.com" leadIcon={<Icon name="mail" size={16} color="currentColor" />} hasSupport supportText="Support text" />
      <InputText label="Com tooltip" placeholder="Placeholder text" hasTooltip tooltipText="Informe o CNPJ sem pontuação" hasSupport supportText="Support text" />
      <InputText label="Com ícone e tooltip" placeholder="Placeholder text" leadIcon={<Icon name="profile" size={16} color="currentColor" />} hasTooltip tooltipText="Informação adicional" hasSupport supportText="Support text" />
    </div>,
  parameters: {
    layout: 'padded'
  }
}`,...g.parameters?.docs?.source}}}}));v();export{h as Estados,m as Playground,g as Variantes,_ as __namedExportsOrder,f as default,v as n,l as t};