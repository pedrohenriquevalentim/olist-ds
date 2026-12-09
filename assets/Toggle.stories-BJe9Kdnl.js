import{a as e,i as t,s as n}from"./preload-helper-CxWOkEOm.js";import{lt as r}from"./iframe-B4ssgMOS.js";import{t as i}from"./jsx-runtime-CvrI17ha.js";var a,o,s,c,l,u,d,f,p=t((()=>{a=`_wrapper_ucm8x_5`,o=`_wrapperDisabled_ucm8x_22`,s=`_toggle_ucm8x_5`,c=`_input_ucm8x_5`,l=`_control_ucm8x_5`,u=`_dot_ucm8x_5`,d=`_labelText_ucm8x_5`,f={wrapper:a,wrapperDisabled:o,toggle:s,input:c,control:l,dot:u,labelText:d}})),m,h,g,_=t((()=>{m=n(r(),1),p(),h=i(),g=({label:e,checked:t,defaultChecked:n,disabled:r=!1,className:i,id:a,onChange:o,onKeyDown:s,...c})=>{let l=(0,m.useId)(),u=a??l,d=m.useRef(null),[p,g]=m.useState(!!n),_=t!==void 0,v=_?t:p;return(0,h.jsxs)(`label`,{className:[f.wrapper,r?f.wrapperDisabled:void 0,i].filter(Boolean).join(` `),htmlFor:u,children:[(0,h.jsxs)(`span`,{className:f.toggle,children:[(0,h.jsx)(`input`,{ref:d,type:`checkbox`,role:`switch`,id:u,className:f.input,checked:v,disabled:r,"aria-checked":v,onChange:e=>{_||g(e.target.checked),o?.(e)},onKeyDown:e=>{s?.(e),!e.defaultPrevented&&e.key===`Enter`&&(e.preventDefault(),d.current?.click())},...c}),(0,h.jsx)(`span`,{className:f.control,"aria-hidden":`true`,children:(0,h.jsx)(`span`,{className:f.dot})})]}),e!==void 0&&(0,h.jsx)(`span`,{className:f.labelText,children:e})]})},g.__docgenInfo={description:``,methods:[],displayName:`Toggle`,props:{label:{required:!1,tsType:{name:`string`},description:"Texto exibido ao lado do controle. Sem label, passe `aria-label` para o nome acessível."},disabled:{defaultValue:{value:`false`,computed:!1},required:!1}},composes:[`Omit`]}})),v=e({ComLabel:()=>w,Desabilitado:()=>T,Estados:()=>C,Playground:()=>S,__namedExportsOrder:()=>E,default:()=>x}),y,b,x,S,C,w,T,E,D=t((()=>{y=n(r(),1),_(),b=i(),x={title:`Components/Forms/Toggle`,component:g,parameters:{layout:`centered`},argTypes:{label:{control:`text`,description:"Texto exibido ao lado do controle. Sem label, informe `aria-label`."},checked:{control:`boolean`,description:`Define se o toggle está ligado (modo controlado).`},defaultChecked:{control:`boolean`,description:`Estado inicial no modo não controlado.`},disabled:{control:`boolean`,description:`Desabilita o toggle, bloqueando interações.`,table:{defaultValue:{summary:`false`}}},onChange:{action:`alterado`,description:`Callback disparado ao ligar ou desligar.`}}},S={args:{label:`Receber notificações`,disabled:!1},render:e=>{let[t,n]=(0,y.useState)(!1);return(0,b.jsx)(g,{...e,checked:t,onChange:e=>n(e.target.checked)})}},C={render:()=>(0,b.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`1rem`},children:[(0,b.jsx)(g,{"aria-label":`Desligado`}),(0,b.jsx)(g,{"aria-label":`Ligado`,defaultChecked:!0}),(0,b.jsx)(g,{"aria-label":`Desabilitado desligado`,disabled:!0}),(0,b.jsx)(g,{"aria-label":`Desabilitado ligado`,disabled:!0,defaultChecked:!0})]})},w={name:`Com label`,render:()=>(0,b.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`1rem`},children:[(0,b.jsx)(g,{label:`Notificações por e-mail`,defaultChecked:!0}),(0,b.jsx)(g,{label:`Modo escuro`})]})},T={render:()=>(0,b.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`1rem`},children:[(0,b.jsx)(g,{label:`Recurso indisponível`,disabled:!0}),(0,b.jsx)(g,{label:`Recurso fixo ativado`,disabled:!0,defaultChecked:!0})]})},E=[`Playground`,`Estados`,`ComLabel`,`Desabilitado`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Receber notificações',
    disabled: false
  },
  render: args => {
    const [checked, setChecked] = useState(false);
    return <Toggle {...args} checked={checked} onChange={e => setChecked(e.target.checked)} />;
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  }}>
      <Toggle aria-label="Desligado" />
      <Toggle aria-label="Ligado" defaultChecked />
      <Toggle aria-label="Desabilitado desligado" disabled />
      <Toggle aria-label="Desabilitado ligado" disabled defaultChecked />
    </div>
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Com label',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  }}>
      <Toggle label="Notificações por e-mail" defaultChecked />
      <Toggle label="Modo escuro" />
    </div>
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  }}>
      <Toggle label="Recurso indisponível" disabled />
      <Toggle label="Recurso fixo ativado" disabled defaultChecked />
    </div>
}`,...T.parameters?.docs?.source}}}}));D();export{w as ComLabel,T as Desabilitado,C as Estados,S as Playground,E as __namedExportsOrder,x as default,D as n,v as t};