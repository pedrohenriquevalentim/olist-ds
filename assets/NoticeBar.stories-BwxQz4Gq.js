import{a as e,i as t}from"./preload-helper-CxWOkEOm.js";import{lt as n}from"./iframe-DFjfHogP.js";import{t as r}from"./jsx-runtime-CvrI17ha.js";import{n as i,r as a,t as o}from"./Link-Cr2VhKyR.js";import{r as s,t as c}from"./Icon-CVAa5Ds2.js";import{t as l}from"./Link-B5_iXElO.js";import{t as u}from"./Button-C5wD5kZO.js";import{t as d}from"./Button-BLwg2JZ1.js";var f=t((()=>{a()})),p,m,h=t((()=>{n(),f(),p=r(),m=({intent:e=`brand`,message:t,icon:n,action:r,onDismiss:a,dismissLabel:o=`Dispensar aviso`,...s})=>(0,p.jsx)(i,{intent:e,message:t,icon:n,action:r,onClose:a,closeLabel:o,...s}),m.__docgenInfo={description:``,methods:[],displayName:`NoticeBar`,props:{intent:{required:!1,tsType:{name:`union`,raw:`'brand' | 'neutral' | 'informative' | 'success' | 'warning' | 'error'`,elements:[{name:`literal`,value:`'brand'`},{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'informative'`},{name:`literal`,value:`'success'`},{name:`literal`,value:`'warning'`},{name:`literal`,value:`'error'`}]},description:"Intenção do aviso. Define cores e o papel ARIA (`alert` em error, `status` nas demais).",defaultValue:{value:`'brand'`,computed:!1}},message:{required:!0,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:`Texto do aviso, em uma única linha.`},icon:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:"Ícone opcional. Use `currentColor` nos SVGs para herdar a cor da intenção."},action:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:"Ação opcional: passe um `Link` ou um `Button` (size small) do DS."},onDismiss:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Quando informado, exibe o botão de dispensar e chama esta função ao clicar.`},dismissLabel:{required:!1,tsType:{name:`string`},description:`Rótulo acessível do botão de dispensar.`,defaultValue:{value:`'Dispensar aviso'`,computed:!1}}},composes:[`Omit`]}})),g=e({ComBotao:()=>x,ComIcone:()=>C,ComLink:()=>b,Dispensavel:()=>S,Intencoes:()=>w,Padrao:()=>y,__namedExportsOrder:()=>T,default:()=>v}),_,v,y,b,x,S,C,w,T,E=t((()=>{h(),d(),o(),s(),_=r(),v={title:`Organisms/NoticeBar`,component:m,parameters:{layout:`padded`},argTypes:{intent:{control:`select`,options:[`brand`,`informative`,`neutral`,`success`,`warning`,`error`],description:`Intenção do aviso: define cores e papel ARIA.`,table:{defaultValue:{summary:`brand`}}},message:{control:`text`,description:`Texto do aviso, em uma única linha.`},icon:{control:!1,description:`Ícone opcional (ReactNode).`},action:{control:!1,description:`Ação opcional: Link ou Button do DS.`},onDismiss:{action:`onDismiss`,description:`Quando informado, exibe o botão de dispensar.`},dismissLabel:{control:`text`,description:`Rótulo acessível do botão de dispensar.`,table:{defaultValue:{summary:`Dispensar aviso`}}}},args:{intent:`brand`,message:`Novidade: agora você pode importar pedidos em lote.`}},y={},b={args:{action:(0,_.jsx)(l,{href:`#novidades`,children:`Saiba mais`})}},x={args:{intent:`warning`,message:`Seu plano atinge o limite de pedidos neste mês.`,action:(0,_.jsx)(u,{size:`small`,variant:`secondary`,label:`Ver planos`})}},S={args:{intent:`informative`,message:`Manutenção programada para domingo, às 02h.`},render:e=>(0,_.jsx)(m,{...e,onDismiss:e.onDismiss??(()=>{})})},C={args:{intent:`error`,message:`Não foi possível sincronizar seus produtos.`,icon:(0,_.jsx)(c,{name:`alert-circle`,size:16,color:`currentColor`})}},w={render:()=>(0,_.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--shape-spacing-x1-8px)`},children:[`brand`,`informative`,`neutral`,`success`,`warning`,`error`].map(e=>(0,_.jsx)(m,{intent:e,message:`Aviso com intenção ${e}.`,onDismiss:()=>{}},e))})},T=[`Padrao`,`ComLink`,`ComBotao`,`Dispensavel`,`ComIcone`,`Intencoes`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    action: <Link href="#novidades">Saiba mais</Link>
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    intent: 'warning',
    message: 'Seu plano atinge o limite de pedidos neste mês.',
    action: <Button size="small" variant="secondary" label="Ver planos" />
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    intent: 'informative',
    message: 'Manutenção programada para domingo, às 02h.'
  },
  render: args => <NoticeBar {...args} onDismiss={args.onDismiss ?? (() => {})} />
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    intent: 'error',
    message: 'Não foi possível sincronizar seus produtos.',
    icon: <Icon name="alert-circle" size={16} color="currentColor" />
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--shape-spacing-x1-8px)'
  }}>
      {(['brand', 'informative', 'neutral', 'success', 'warning', 'error'] as const).map(intent => <NoticeBar key={intent} intent={intent} message={\`Aviso com intenção \${intent}.\`} onDismiss={() => {}} />)}
    </div>
}`,...w.parameters?.docs?.source}}}}));E();export{x as ComBotao,C as ComIcone,b as ComLink,S as Dispensavel,w as Intencoes,y as Padrao,T as __namedExportsOrder,v as default,E as n,g as t};