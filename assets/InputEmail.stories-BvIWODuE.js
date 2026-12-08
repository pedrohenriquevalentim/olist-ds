import{a as e,i as t,s as n}from"./preload-helper-CxWOkEOm.js";import{lt as r}from"./iframe-DFjfHogP.js";import{t as i}from"./jsx-runtime-CvrI17ha.js";import{r as a,t as o}from"./Icon-CVAa5Ds2.js";import{n as s,t as c}from"./InputText-B2nhAcSR.js";var l=t((()=>{s()})),u,d,f,p,m=t((()=>{u=n(r(),1),l(),d=i(),f=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,p=({autoComplete:e=`email`,inputMode:t=`email`,placeholder:n=`nome@email.com`,validateOnBlur:r=!1,invalidMessage:i=`Informe um e-mail válido`,isError:a=!1,hasSupport:o=!1,supportText:s,onChange:l,onBlur:p,...m})=>{let[h,g]=(0,u.useState)(!1),_=e=>{g(!1),l?.(e)},v=e=>{if(r){let t=e.target.value.trim();g(t!==``&&!f.test(t))}p?.(e)},y=r&&h&&!a;return(0,d.jsx)(c,{...m,type:`email`,autoComplete:e,inputMode:t,placeholder:n,isError:a||y,hasSupport:y?!0:o,supportText:y?i:s,onChange:_,onBlur:v})},p.__docgenInfo={description:``,methods:[],displayName:`InputEmail`,props:{validateOnBlur:{required:!1,tsType:{name:`boolean`},description:`Valida o formato do e-mail ao sair do campo (blur)`,defaultValue:{value:`false`,computed:!1}},invalidMessage:{required:!1,tsType:{name:`string`},description:`Mensagem exibida quando o formato do e-mail é inválido`,defaultValue:{value:`'Informe um e-mail válido'`,computed:!1}},autoComplete:{defaultValue:{value:`'email'`,computed:!1},required:!1},inputMode:{defaultValue:{value:`'email'`,computed:!1},required:!1},placeholder:{defaultValue:{value:`'nome@email.com'`,computed:!1},required:!1},isError:{defaultValue:{value:`false`,computed:!1},required:!1},hasSupport:{defaultValue:{value:`false`,computed:!1},required:!1}},composes:[`Omit`]}})),h=e({ComErro:()=>S,ComValidacao:()=>x,Desabilitado:()=>w,Playground:()=>b,Sucesso:()=>C,__namedExportsOrder:()=>T,default:()=>v}),g,_,v,y,b,x,S,C,w,T,E=t((()=>{g=n(r(),1),m(),a(),_=i(),v={title:`Components/Forms/InputEmail`,component:p,parameters:{docs:{description:{component:`Campo de e-mail de linha única. Wrapper de InputText com type="email", preenchimento automático e teclado de e-mail, e validação opcional de formato ao sair do campo.`}}},argTypes:{label:{control:`text`,description:`Texto do label acima do campo`},placeholder:{control:`text`,description:`Texto exibido quando o campo está vazio`},leadIcon:{control:{type:`select`},options:[`nenhum`,`mail`],mapping:{nenhum:void 0,mail:(0,_.jsx)(o,{name:`mail`,size:16,color:`currentColor`})},description:`Ícone à esquerda dentro do campo (ReactNode)`},validateOnBlur:{control:`boolean`,description:`Valida o formato do e-mail ao sair do campo`},invalidMessage:{control:`text`,description:`Mensagem exibida quando o formato é inválido`},hasSupport:{control:`boolean`,description:`Exibe o texto de suporte abaixo do campo`},supportText:{control:`text`,description:`Texto de suporte`},hasTooltip:{control:`boolean`,description:`Exibe o ícone de informação ao lado do label`},tooltipText:{control:`text`,description:`Conteúdo acessível do tooltip`},isSuccess:{control:`boolean`,description:`Estado de sucesso`},isError:{control:`boolean`,description:`Estado de erro`},isDisabled:{control:`boolean`,description:`Desabilita o campo`}}},y=e=>{let[t,n]=(0,g.useState)(e.value??``);return(0,_.jsx)(p,{...e,value:t,onChange:n})},b={name:`Playground`,render:e=>(0,_.jsx)(y,{...e}),args:{label:`E-mail`,hasSupport:!0,supportText:`Usaremos este e-mail para entrar em contato`}},x={name:`Com validação`,render:e=>(0,_.jsx)(y,{...e}),args:{label:`E-mail`,validateOnBlur:!0},parameters:{docs:{description:{story:`Digite um e-mail com formato inválido e saia do campo para ver a mensagem de erro.`}}}},S={name:`Com erro`,render:e=>(0,_.jsx)(y,{...e}),args:{label:`E-mail`,value:`maria@loja`,isError:!0,hasSupport:!0,supportText:`Este e-mail já está cadastrado`}},C={render:e=>(0,_.jsx)(y,{...e}),args:{label:`E-mail`,value:`maria@loja.com.br`,isSuccess:!0,hasSupport:!0,supportText:`E-mail confirmado`}},w={render:e=>(0,_.jsx)(y,{...e}),args:{label:`E-mail`,isDisabled:!0,hasSupport:!0,supportText:`Campo indisponível`}},T=[`Playground`,`ComValidacao`,`ComErro`,`Sucesso`,`Desabilitado`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Playground',
  render: args => <ControlledTemplate {...args} />,
  args: {
    label: 'E-mail',
    hasSupport: true,
    supportText: 'Usaremos este e-mail para entrar em contato'
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Com validação',
  render: args => <ControlledTemplate {...args} />,
  args: {
    label: 'E-mail',
    validateOnBlur: true
  },
  parameters: {
    docs: {
      description: {
        story: 'Digite um e-mail com formato inválido e saia do campo para ver a mensagem de erro.'
      }
    }
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Com erro',
  render: args => <ControlledTemplate {...args} />,
  args: {
    label: 'E-mail',
    value: 'maria@loja',
    isError: true,
    hasSupport: true,
    supportText: 'Este e-mail já está cadastrado'
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: args => <ControlledTemplate {...args} />,
  args: {
    label: 'E-mail',
    value: 'maria@loja.com.br',
    isSuccess: true,
    hasSupport: true,
    supportText: 'E-mail confirmado'
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: args => <ControlledTemplate {...args} />,
  args: {
    label: 'E-mail',
    isDisabled: true,
    hasSupport: true,
    supportText: 'Campo indisponível'
  }
}`,...w.parameters?.docs?.source}}}}));E();export{S as ComErro,x as ComValidacao,w as Desabilitado,b as Playground,C as Sucesso,T as __namedExportsOrder,v as default,E as n,h as t};