import{a as e,i as t}from"./preload-helper-CxWOkEOm.js";import{lt as n}from"./iframe-DFjfHogP.js";import{t as r}from"./jsx-runtime-CvrI17ha.js";import{n as i,r as a,t as o}from"./Link-Cr2VhKyR.js";import{r as s,t as c}from"./Icon-CVAa5Ds2.js";import{t as l}from"./Link-B5_iXElO.js";var u=e({Alerta:()=>y,ComAcao:()=>S,ComIcone:()=>C,Dispensavel:()=>w,Erro:()=>b,Informativo:()=>_,Intencoes:()=>x,Marca:()=>g,Neutro:()=>h,Sucesso:()=>v,__namedExportsOrder:()=>T,default:()=>m}),d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E=t((()=>{n(),a(),o(),s(),d=r(),f=(0,d.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,"aria-hidden":`true`,children:(0,d.jsx)(`path`,{d:`M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15L6 16ZM10 21h4`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`,strokeLinejoin:`round`})}),p=[`brand`,`neutral`,`informative`,`success`,`warning`,`error`],m={title:`Components/Display & Feedback/AlertBar`,component:i,parameters:{layout:`padded`},argTypes:{intent:{control:`select`,options:[...p],description:"Intenção do aviso. Define cores e papel ARIA (`alert` em error, `status` nas demais).",table:{defaultValue:{summary:`neutral`}}},message:{control:`text`,description:`Texto do aviso, em uma única linha. Obrigatório.`},icon:{control:{type:`select`},options:[`Nenhum`,`Sino`],mapping:{Nenhum:void 0,Sino:f},description:"Ícone opcional. Use `currentColor` nos SVGs."},onClose:{action:`onClose`,description:`Exibe o botão de fechar e é chamado ao clicar nele.`},closeLabel:{control:`text`,description:`Rótulo acessível do botão de fechar.`,table:{defaultValue:{summary:`Fechar`}}},action:{control:{type:`select`},options:[`Nenhuma`,`Link`],mapping:{Nenhuma:void 0,Link:(0,d.jsx)(l,{href:`#`,children:`Ver detalhes`})},description:`Ação opcional, como um Link ou Button.`}},args:{intent:`neutral`,message:`Manutenção programada para domingo, às 22h.`}},h={},g={args:{intent:`brand`,message:`Novidade: conheça o novo painel de vendas.`}},_={args:{intent:`informative`,message:`Seus pedidos estão sendo sincronizados.`}},v={args:{intent:`success`,message:`Integração com o marketplace concluída.`}},y={args:{intent:`warning`,message:`Seu certificado digital vence em 5 dias.`}},b={args:{intent:`error`,message:`Não foi possível emitir 3 notas fiscais.`}},x={render:()=>(0,d.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`1rem`},children:p.map(e=>(0,d.jsx)(i,{intent:e,message:`Aviso com intenção ${e}.`},e))})},S={args:{intent:`warning`,message:`Seu certificado digital vence em 5 dias.`,action:(0,d.jsx)(l,{href:`#`,children:`Ver detalhes`})}},C={args:{intent:`informative`,message:`Você tem 2 pedidos aguardando aprovação.`,icon:(0,d.jsx)(c,{name:`informative-circle`,size:24,color:`currentColor`}),action:(0,d.jsx)(l,{href:`#`,children:`Revisar`})}},w={args:{intent:`success`,message:`Pedido aprovado com sucesso.`,icon:(0,d.jsx)(c,{name:`informative-circle`,size:24,color:`currentColor`}),onClose:()=>{}}},T=[`Neutro`,`Marca`,`Informativo`,`Sucesso`,`Alerta`,`Erro`,`Intencoes`,`ComAcao`,`ComIcone`,`Dispensavel`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    intent: 'brand',
    message: 'Novidade: conheça o novo painel de vendas.'
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    intent: 'informative',
    message: 'Seus pedidos estão sendo sincronizados.'
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    intent: 'success',
    message: 'Integração com o marketplace concluída.'
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    intent: 'warning',
    message: 'Seu certificado digital vence em 5 dias.'
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    intent: 'error',
    message: 'Não foi possível emitir 3 notas fiscais.'
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  }}>
      {intents.map(intent => <AlertBar key={intent} intent={intent} message={\`Aviso com intenção \${intent}.\`} />)}
    </div>
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    intent: 'warning',
    message: 'Seu certificado digital vence em 5 dias.',
    action: <Link href="#">Ver detalhes</Link>
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    intent: 'informative',
    message: 'Você tem 2 pedidos aguardando aprovação.',
    icon: <Icon name="informative-circle" size={24} color="currentColor" />,
    action: <Link href="#">Revisar</Link>
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    intent: 'success',
    message: 'Pedido aprovado com sucesso.',
    icon: <Icon name="informative-circle" size={24} color="currentColor" />,
    onClose: () => {}
  }
}`,...w.parameters?.docs?.source}}}}));E();export{y as Alerta,S as ComAcao,C as ComIcone,w as Dispensavel,b as Erro,_ as Informativo,x as Intencoes,g as Marca,h as Neutro,v as Sucesso,T as __namedExportsOrder,m as default,E as n,u as t};