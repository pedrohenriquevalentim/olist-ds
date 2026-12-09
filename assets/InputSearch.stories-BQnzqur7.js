import{a as e,i as t,s as n}from"./preload-helper-CxWOkEOm.js";import{lt as r}from"./iframe-B4ssgMOS.js";import{t as i}from"./jsx-runtime-CvrI17ha.js";import{t as a}from"./ButtonIcon-Dyy_xVEJ.js";import{t as o}from"./ButtonIcon-zsqrlFHd.js";import{r as s,t as c}from"./Icon-DqUQE6IT.js";var l,u,d,f,p,m,h,g,_=t((()=>{l=`_wrapper_1wux7_7`,u=`_label_1wux7_18`,d=`_labelDisabled_1wux7_31`,f=`_inputBase_1wux7_39`,p=`_input_1wux7_39`,m=`_supportText_1wux7_126`,h=`_supportTextDisabled_1wux7_140`,g={wrapper:l,label:u,labelDisabled:d,inputBase:f,input:p,supportText:m,supportTextDisabled:h}})),v,y,b,x=t((()=>{v=n(r(),1),_(),s(),o(),y=i(),b=({label:e,placeholder:t=`Buscar`,support:n=!1,supportText:r,value:i,defaultValue:o=``,onChange:s,onSearch:l,isDisabled:u=!1,className:d,id:f,onKeyDown:p,"aria-label":m,...h})=>{let _=(0,v.useId)(),b=f??_,x=(0,v.useRef)(null),[S,C]=(0,v.useState)(o),w=i!==void 0,T=w?i:S,E=e=>{w||C(e.target.value),s?.(e.target.value)},D=e=>{p?.(e),!e.defaultPrevented&&(e.key===`Enter`&&l?.(T),e.key===`Escape`&&(w||C(``),s?.(``),x.current?.focus()))},O=()=>{l?.(T)};return(0,y.jsxs)(`div`,{role:`search`,className:[g.wrapper,d].filter(Boolean).join(` `),children:[e&&(0,y.jsx)(`label`,{htmlFor:b,className:[g.label,u?g.labelDisabled:``].filter(Boolean).join(` `),children:e}),(0,y.jsxs)(`div`,{className:g.inputBase,children:[(0,y.jsx)(`input`,{...h,ref:x,id:b,type:`search`,className:g.input,placeholder:t,value:T,onChange:E,onKeyDown:D,disabled:u,"aria-label":m??e??t,autoComplete:`off`}),(0,y.jsx)(a,{variant:`tertiary`,icon:(0,y.jsx)(c,{name:`search`,size:16,color:`currentColor`}),onClick:O,disabled:u,"aria-label":`Buscar`})]}),n&&r&&(0,y.jsx)(`p`,{className:[g.supportText,u?g.supportTextDisabled:``].filter(Boolean).join(` `),children:r})]})},b.__docgenInfo={description:``,methods:[],displayName:`InputSearch`,props:{label:{required:!1,tsType:{name:`string`},description:`Texto do label acima do campo`},placeholder:{required:!1,tsType:{name:`string`},description:`Placeholder exibido quando o campo está vazio`,defaultValue:{value:`'Buscar'`,computed:!1}},support:{required:!1,tsType:{name:`boolean`},description:`Exibe o texto de suporte abaixo do campo`,defaultValue:{value:`false`,computed:!1}},supportText:{required:!1,tsType:{name:`string`},description:`Texto de suporte`},value:{required:!1,tsType:{name:`string`},description:`Valor controlado do input. Se omitido, o campo funciona não controlado`},defaultValue:{required:!1,tsType:{name:`string`},description:`Valor inicial no modo não controlado`,defaultValue:{value:`''`,computed:!1}},onChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(value: string) => void`,signature:{arguments:[{type:{name:`string`},name:`value`}],return:{name:`void`}}},description:`Callback disparado ao digitar ou ao limpar com Escape`},onSearch:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(value: string) => void`,signature:{arguments:[{type:{name:`string`},name:`value`}],return:{name:`void`}}},description:`Callback disparado ao acionar a busca (botão ou Enter)`},isDisabled:{required:!1,tsType:{name:`boolean`},description:`Desabilita o campo`,defaultValue:{value:`false`,computed:!1}},className:{required:!1,tsType:{name:`string`},description:``}},composes:[`Omit`]}})),S=e({Estados:()=>k,NaoControlado:()=>O,Playground:()=>D,__namedExportsOrder:()=>A,default:()=>T}),C,w,T,E,D,O,k,A,j=t((()=>{C=n(r(),1),x(),w=i(),T={title:`Components/Forms/InputSearch`,component:b,parameters:{docs:{description:{component:`Campo de busca com borda pill e botão ícone de ação. Suporta label, texto de suporte e estado desabilitado.`}}},argTypes:{label:{control:`text`,description:`Texto do label acima do campo`},placeholder:{control:`text`,description:`Texto exibido quando o campo está vazio`},support:{control:`boolean`,description:`Exibe o texto de suporte abaixo do campo`},supportText:{control:`text`,description:`Texto de suporte`},isDisabled:{control:`boolean`,description:`Desabilita o campo e o botão de ação`}}},E=e=>{let[t,n]=(0,C.useState)(``);return(0,w.jsx)(b,{...e,value:t,onChange:n})},D={name:`Playground`,render:e=>(0,w.jsx)(E,{...e}),args:{label:`Label text`,placeholder:`Placeholder text`,support:!1}},O={name:`Não controlado`,args:{label:`Pesquisar pedido`,placeholder:`Digite o número do pedido`,defaultValue:``},parameters:{docs:{description:{story:"Sem a prop `value`, o campo mantém o próprio estado. Escape limpa o texto e Enter ou o botão disparam `onSearch`."}}}},k={render:()=>(0,w.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`24px`,maxWidth:`360px`},children:[(0,w.jsx)(b,{label:`Enabled`,placeholder:`Placeholder text`,value:``}),(0,w.jsx)(b,{label:`Preenchido`,placeholder:`Placeholder text`,value:`Filled text`}),(0,w.jsx)(b,{label:`Com suporte`,placeholder:`Placeholder text`,support:!0,supportText:`Texto de suporte`,value:``}),(0,w.jsx)(b,{label:`Desabilitado`,placeholder:`Placeholder text`,isDisabled:!0,value:``})]}),parameters:{layout:`padded`}},A=[`Playground`,`NaoControlado`,`Estados`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Playground',
  render: args => <ControlledTemplate {...args} />,
  args: {
    label: 'Label text',
    placeholder: 'Placeholder text',
    support: false
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Não controlado',
  args: {
    label: 'Pesquisar pedido',
    placeholder: 'Digite o número do pedido',
    defaultValue: ''
  },
  parameters: {
    docs: {
      description: {
        story: 'Sem a prop \`value\`, o campo mantém o próprio estado. Escape limpa o texto e Enter ou o botão disparam \`onSearch\`.'
      }
    }
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    maxWidth: '360px'
  }}>
      <InputSearch label="Enabled" placeholder="Placeholder text" value="" />
      <InputSearch label="Preenchido" placeholder="Placeholder text" value="Filled text" />
      <InputSearch label="Com suporte" placeholder="Placeholder text" support supportText="Texto de suporte" value="" />
      <InputSearch label="Desabilitado" placeholder="Placeholder text" isDisabled value="" />
    </div>,
  parameters: {
    layout: 'padded'
  }
}`,...k.parameters?.docs?.source}}}}));j();export{k as Estados,O as NaoControlado,D as Playground,A as __namedExportsOrder,T as default,j as n,S as t};