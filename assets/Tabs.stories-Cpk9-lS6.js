import{a as e,i as t,s as n}from"./preload-helper-CxWOkEOm.js";import{lt as r}from"./iframe-B4ssgMOS.js";import{t as i}from"./jsx-runtime-CvrI17ha.js";import{t as a}from"./Badge-D48Iu1Yg.js";import{t as o}from"./Badge-BGhrRHX3.js";var s,c,l,u,d,f,p,m,h=t((()=>{s=`_root_9wxbh_3`,c=`_tablist_9wxbh_10`,l=`_tab_9wxbh_10`,u=`_tabSelected_9wxbh_60`,d=`_label_9wxbh_82`,f=`_badge_9wxbh_87`,p=`_panel_9wxbh_93`,m={root:s,tablist:c,tab:l,tabSelected:u,label:d,badge:f,panel:p}})),g,_,v,y=t((()=>{g=n(r(),1),h(),_=i(),v=({items:e,value:t,defaultValue:n,onChange:r,activationMode:i=`automatic`,className:a,"aria-label":o,...s})=>{let c=(0,g.useId)(),l=(0,g.useRef)([]),u=e.findIndex(e=>!e.disabled),[d,f]=(0,g.useState)(n??e[u]?.id),p=t===void 0?d:t,h=e.findIndex(e=>e.id===p),v=h>=0&&!e[h].disabled?h:u,y=e=>`${c}-tab-${e}`,b=e=>`${c}-panel-${e}`,x=n=>{let i=e[n];!i||i.disabled||i.id===p||(t===void 0&&f(i.id),r?.(i.id))},S=t=>{t<0||e[t]?.disabled||(l.current[t]?.focus(),i===`automatic`&&x(t))},C=(t,n)=>{for(let r=1;r<=e.length;r+=1){let i=(t+n*r+e.length*r)%e.length;if(!e[i].disabled){S(i);return}}},w=(t,n)=>{switch(t.key){case`ArrowRight`:t.preventDefault(),C(n,1);break;case`ArrowLeft`:t.preventDefault(),C(n,-1);break;case`Home`:t.preventDefault(),S(e.findIndex(e=>!e.disabled));break;case`End`:{t.preventDefault();let n=e.length-1;for(;n>=0&&e[n].disabled;)--n;S(n);break}case`Enter`:case` `:t.preventDefault(),x(n);break;default:}};return(0,_.jsxs)(`div`,{className:[m.root,a].filter(Boolean).join(` `),...s,children:[(0,_.jsx)(`div`,{role:`tablist`,"aria-label":o,className:m.tablist,children:e.map((e,t)=>{let n=t===h;return(0,_.jsxs)(`button`,{ref:e=>{l.current[t]=e},id:y(e.id),type:`button`,role:`tab`,"aria-selected":n,"aria-controls":e.content===void 0?void 0:b(e.id),disabled:e.disabled,tabIndex:t===v?0:-1,className:[m.tab,n?m.tabSelected:void 0].filter(Boolean).join(` `),onClick:()=>x(t),onKeyDown:e=>w(e,t),children:[(0,_.jsx)(`span`,{className:m.label,children:e.label}),e.badge&&(0,_.jsx)(`span`,{className:m.badge,children:e.badge})]},e.id)})}),e.map((e,t)=>e.content===void 0?null:(0,_.jsx)(`div`,{id:b(e.id),role:`tabpanel`,"aria-labelledby":y(e.id),tabIndex:0,hidden:t!==h,className:m.panel,children:e.content},e.id))]})},v.__docgenInfo={description:``,methods:[],displayName:`Tabs`,props:{items:{required:!0,tsType:{name:`Array`,elements:[{name:`TabsItem`}],raw:`TabsItem[]`},description:`Abas exibidas (recomendado de 2 a 5).`},value:{required:!1,tsType:{name:`string`},description:`Id da aba ativa (modo controlado).`},defaultValue:{required:!1,tsType:{name:`string`},description:`Id da aba inicial (modo não controlado). Padrão: primeira aba habilitada.`},onChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(id: string) => void`,signature:{arguments:[{type:{name:`string`},name:`id`}],return:{name:`void`}}},description:`Callback disparado ao ativar uma aba.`},activationMode:{required:!1,tsType:{name:`union`,raw:`'automatic' | 'manual'`,elements:[{name:`literal`,value:`'automatic'`},{name:`literal`,value:`'manual'`}]},description:`Como as abas são ativadas pelas setas: automático (ao focar) ou manual (Enter ou Space).`,defaultValue:{value:`'automatic'`,computed:!1}},"aria-label":{required:!1,tsType:{name:`string`},description:`Nome acessível da lista de abas.`}},composes:[`Omit`]}})),b=e({AtivacaoManual:()=>P,CincoAbas:()=>A,ComAbaDesabilitada:()=>M,ComBadge:()=>j,ComPaineis:()=>N,Controlado:()=>F,DuasAbas:()=>D,Playground:()=>E,QuatroAbas:()=>k,TresAbas:()=>O,__namedExportsOrder:()=>I,default:()=>T}),x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L=t((()=>{x=n(r(),1),y(),o(),S=i(),C=e=>(0,S.jsx)(a,{type:`status`,intent:`brand`,children:e}),w=[{id:`dados`,label:`Dados`},{id:`historico`,label:`Histórico`},{id:`anexos`,label:`Anexos`},{id:`notas`,label:`Notas`},{id:`config`,label:`Configurações`}],T={title:`Components/Navigation/Tabs`,component:v,parameters:{layout:`centered`},argTypes:{items:{control:`object`,description:`Abas: id, label, badge, disabled e content.`},value:{control:`text`,description:`Id da aba ativa (modo controlado).`},defaultValue:{control:`text`,description:`Id da aba inicial (modo não controlado).`},activationMode:{control:`radio`,options:[`automatic`,`manual`],description:`Automático ativa a aba ao focar com as setas; manual exige Enter ou Space.`,table:{defaultValue:{summary:`automatic`}}},"aria-label":{control:`text`,description:`Nome acessível da lista de abas.`},onChange:{action:`alterado`,description:`Callback disparado ao ativar uma aba.`}}},E={args:{"aria-label":`Seções do pedido`,items:w.slice(0,3),defaultValue:`dados`}},D={args:{"aria-label":`Visões`,items:w.slice(0,2)}},O={args:{"aria-label":`Seções do pedido`,items:w.slice(0,3)}},k={args:{"aria-label":`Seções do pedido`,items:w.slice(0,4)}},A={args:{"aria-label":`Seções do pedido`,items:w}},j={args:{"aria-label":`Caixa de entrada`,items:[{id:`recebidas`,label:`Recebidas`,badge:C(`12`)},{id:`enviadas`,label:`Enviadas`},{id:`arquivadas`,label:`Arquivadas`,badge:C(`3`)}]}},M={args:{"aria-label":`Seções do pedido`,items:[{id:`dados`,label:`Dados`},{id:`historico`,label:`Histórico`,disabled:!0},{id:`anexos`,label:`Anexos`}]}},N={args:{"aria-label":`Detalhes do pedido`,items:[{id:`dados`,label:`Dados`,content:(0,S.jsx)(`p`,{children:`Dados cadastrais do pedido.`})},{id:`historico`,label:`Histórico`,badge:C(`4`),content:(0,S.jsx)(`p`,{children:`Histórico de alterações do pedido.`})},{id:`anexos`,label:`Anexos`,content:(0,S.jsx)(`p`,{children:`Nenhum anexo enviado.`})}]}},P={args:{"aria-label":`Detalhes do pedido`,activationMode:`manual`,items:[{id:`dados`,label:`Dados`,content:(0,S.jsx)(`p`,{children:`Use as setas para focar e Enter ou Space para ativar.`})},{id:`historico`,label:`Histórico`,content:(0,S.jsx)(`p`,{children:`Conteúdo do histórico.`})},{id:`anexos`,label:`Anexos`,content:(0,S.jsx)(`p`,{children:`Conteúdo dos anexos.`})}]}},F={render:()=>{let[e,t]=(0,x.useState)(`historico`);return(0,S.jsx)(v,{"aria-label":`Detalhes do pedido`,value:e,onChange:t,items:[{id:`dados`,label:`Dados`,content:(0,S.jsx)(`p`,{children:`Dados do pedido.`})},{id:`historico`,label:`Histórico`,content:(0,S.jsx)(`p`,{children:`Histórico do pedido.`})}]})}},I=[`Playground`,`DuasAbas`,`TresAbas`,`QuatroAbas`,`CincoAbas`,`ComBadge`,`ComAbaDesabilitada`,`ComPaineis`,`AtivacaoManual`,`Controlado`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Seções do pedido',
    items: itensBase.slice(0, 3),
    defaultValue: 'dados'
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Visões',
    items: itensBase.slice(0, 2)
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Seções do pedido',
    items: itensBase.slice(0, 3)
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Seções do pedido',
    items: itensBase.slice(0, 4)
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Seções do pedido',
    items: itensBase
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Caixa de entrada',
    items: [{
      id: 'recebidas',
      label: 'Recebidas',
      badge: badge('12')
    }, {
      id: 'enviadas',
      label: 'Enviadas'
    }, {
      id: 'arquivadas',
      label: 'Arquivadas',
      badge: badge('3')
    }]
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Seções do pedido',
    items: [{
      id: 'dados',
      label: 'Dados'
    }, {
      id: 'historico',
      label: 'Histórico',
      disabled: true
    }, {
      id: 'anexos',
      label: 'Anexos'
    }]
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Detalhes do pedido',
    items: [{
      id: 'dados',
      label: 'Dados',
      content: <p>Dados cadastrais do pedido.</p>
    }, {
      id: 'historico',
      label: 'Histórico',
      badge: badge('4'),
      content: <p>Histórico de alterações do pedido.</p>
    }, {
      id: 'anexos',
      label: 'Anexos',
      content: <p>Nenhum anexo enviado.</p>
    }]
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Detalhes do pedido',
    activationMode: 'manual',
    items: [{
      id: 'dados',
      label: 'Dados',
      content: <p>Use as setas para focar e Enter ou Space para ativar.</p>
    }, {
      id: 'historico',
      label: 'Histórico',
      content: <p>Conteúdo do histórico.</p>
    }, {
      id: 'anexos',
      label: 'Anexos',
      content: <p>Conteúdo dos anexos.</p>
    }]
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [ativa, setAtiva] = useState('historico');
    return <Tabs aria-label="Detalhes do pedido" value={ativa} onChange={setAtiva} items={[{
      id: 'dados',
      label: 'Dados',
      content: <p>Dados do pedido.</p>
    }, {
      id: 'historico',
      label: 'Histórico',
      content: <p>Histórico do pedido.</p>
    }]} />;
  }
}`,...F.parameters?.docs?.source}}}}));L();export{P as AtivacaoManual,A as CincoAbas,M as ComAbaDesabilitada,j as ComBadge,N as ComPaineis,F as Controlado,D as DuasAbas,E as Playground,k as QuatroAbas,O as TresAbas,I as __namedExportsOrder,T as default,L as n,b as t};