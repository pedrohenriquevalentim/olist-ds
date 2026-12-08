import{a as e,i as t,s as n}from"./preload-helper-CxWOkEOm.js";import{lt as r}from"./iframe-DFjfHogP.js";import{t as i}from"./jsx-runtime-CvrI17ha.js";import{r as a,t as o}from"./Icon-CVAa5Ds2.js";import{n as s,t as c}from"./InputDate-BQEP9Rbs.js";var l=e({ComCalendario:()=>y,ComErro:()=>g,ComValor:()=>h,Desabilitado:()=>_,Playground:()=>m,__namedExportsOrder:()=>b,default:()=>f}),u,d,f,p,m,h,g,_,v,y,b,x=t((()=>{u=n(r(),1),s(),a(),d=i(),f={title:`Components/Forms/InputDate`,component:c,parameters:{docs:{description:{component:`Campo de data com máscara DD/MM/AAAA, validação de data real (incluindo ano bissexto) e slot opcional para um calendário em popover.`}}},argTypes:{label:{control:`text`,description:`Texto do label acima do campo`},placeholder:{control:`text`,description:`Texto exibido quando o campo está vazio`},hasSupport:{control:`boolean`,description:`Exibe o texto de apoio abaixo do campo`},supportText:{control:`text`,description:`Texto de apoio (dica do formato por padrão)`},hasTooltip:{control:`boolean`,description:`Exibe o ícone de informação ao lado do label`},tooltipText:{control:`text`,description:`Conteúdo acessível do tooltip`},isError:{control:`boolean`,description:`Estado de erro — destaca o campo em vermelho`},isDisabled:{control:`boolean`,description:`Desabilita o campo`},icon:{control:{type:`select`},options:[`padrão`,`relógio`],mapping:{padrão:void 0,relógio:(0,d.jsx)(o,{name:`clock`,size:16,color:`currentColor`})},description:`Ícone decorativo à direita (ReactNode)`},calendar:{control:!1,description:`Conteúdo do popover (ex.: Calendar)`},value:{control:`text`,description:`Valor controlado no formato DD/MM/AAAA`},min:{control:!1,description:`Menor data aceita`},max:{control:!1,description:`Maior data aceita`},onChange:{action:`onChange`,description:`Recebe (valor, Date | null)`},onOpenChange:{action:`onOpenChange`,description:`Abertura/fechamento do popover`}},args:{label:`Data de vencimento`,hasSupport:!0,hasTooltip:!1,isError:!1,isDisabled:!1},decorators:[e=>(0,d.jsx)(`div`,{style:{width:`20rem`,minHeight:`6rem`},children:(0,d.jsx)(e,{})})]},p=e=>{let[t,n]=(0,u.useState)(``);return(0,d.jsx)(c,{...e,value:t,onChange:(t,r)=>{n(t),e.onChange?.(t,r)}})},m={render:e=>(0,d.jsx)(p,{...e})},h={args:{defaultValue:`15/03/2026`}},g={args:{defaultValue:`31/02/2026`,isError:!0,supportText:`Informe uma data válida no formato DD/MM/AAAA`}},_={args:{isDisabled:!0,defaultValue:`15/03/2026`}},v=()=>(0,d.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(7, 1fr)`,gap:`0.25rem`},children:Array.from({length:14},(e,t)=>(0,d.jsx)(`button`,{type:`button`,"aria-label":`Dia ${t+1}`,children:t+1},t))}),y={args:{hasSupport:!0},render:e=>(0,d.jsx)(`div`,{style:{minHeight:`20rem`},children:(0,d.jsx)(c,{...e,calendar:(0,d.jsx)(v,{})})}),parameters:{docs:{description:{story:"O slot `calendar` recebe o Calendar real. Aqui, um mock simples: abre no foco, fecha com Escape ou clique fora."}}}},b=[`Playground`,`ComValor`,`ComErro`,`Desabilitado`,`ComCalendario`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: args => <PlaygroundRender {...args} />
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: '15/03/2026'
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: '31/02/2026',
    isError: true,
    supportText: 'Informe uma data válida no formato DD/MM/AAAA'
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    isDisabled: true,
    defaultValue: '15/03/2026'
  }
}`,..._.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    hasSupport: true
  },
  render: args => <div style={{
    minHeight: '20rem'
  }}>
      <InputDate {...args} calendar={<CalendarioMock />} />
    </div>,
  parameters: {
    docs: {
      description: {
        story: 'O slot \`calendar\` recebe o Calendar real. Aqui, um mock simples: abre no foco, fecha com Escape ou clique fora.'
      }
    }
  }
}`,...y.parameters?.docs?.source}}}}));x();export{y as ComCalendario,g as ComErro,h as ComValor,_ as Desabilitado,m as Playground,b as __namedExportsOrder,f as default,x as n,l as t};