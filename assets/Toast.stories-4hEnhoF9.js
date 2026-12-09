import{a as e,i as t,s as n}from"./preload-helper-CxWOkEOm.js";import{lt as r}from"./iframe-B4ssgMOS.js";import{t as i}from"./jsx-runtime-CvrI17ha.js";import{t as ee}from"./ButtonIcon-Dyy_xVEJ.js";import{t as a}from"./ButtonIcon-zsqrlFHd.js";import{r as o,t as s}from"./Icon-DqUQE6IT.js";import{t as te}from"./Button-Cp5ZPXDe.js";import{t as c}from"./Button-BbtxN6Cs.js";var l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T=t((()=>{l=`_toast_1o0do_7`,u=`_neutral_1o0do_24`,d=`_informative_1o0do_29`,f=`_success_1o0do_34`,p=`_warning_1o0do_39`,m=`_error_1o0do_44`,h=`_loading_1o0do_50`,g=`_icon_1o0do_59`,_=`_content_1o0do_74`,v=`_title_1o0do_82`,y=`_description_1o0do_92`,b=`_action_1o0do_100`,x=`_close_1o0do_107`,S=`_spinner_1o0do_121`,C=`_spinnerTrack_1o0do_125`,w={toast:l,neutral:u,informative:d,success:f,warning:p,error:m,loading:h,icon:g,content:_,title:v,description:y,action:b,close:x,spinner:S,"toast-spin":`_toast-spin_1o0do_1`,spinnerTrack:C}})),E,D,O,k,A,j,M,N=t((()=>{E=n(r(),1),T(),c(),a(),o(),D=i(),O=5e3,k={neutral:`informative-circle`,informative:`informative-circle`,success:`check`,warning:`alert-triangle`,error:`alert-circle`},A=e=>typeof e==`object`&&!!e&&!E.isValidElement(e)&&`label`in e&&`onClick`in e,j=()=>(0,D.jsxs)(`svg`,{className:w.spinner,viewBox:`0 0 24 24`,fill:`none`,"data-testid":`toast-spinner`,children:[(0,D.jsx)(`circle`,{className:w.spinnerTrack,cx:`12`,cy:`12`,r:`9`,stroke:`currentColor`,strokeWidth:`2.5`}),(0,D.jsx)(`path`,{className:w.spinnerArc,d:`M12 3a9 9 0 0 1 9 9`,stroke:`currentColor`,strokeWidth:`2.5`,strokeLinecap:`round`})]}),M=({intent:e=`neutral`,title:t,description:n,icon:r,action:i,onClose:a,duration:o,closeLabel:c=`Fechar notificação`,className:l,onMouseEnter:u,onMouseLeave:d,onFocus:f,onBlur:p,onKeyDown:m,...h})=>{let[g,_]=(0,E.useState)(!1),[v,y]=(0,E.useState)(!1),b=(0,E.useRef)(a);(0,E.useEffect)(()=>{b.current=a});let x=g||v,S=e===`loading`,C=e===`error`,T=!S&&a!==void 0&&o!==void 0,M=o===void 0?O:Math.max(o,O);(0,E.useEffect)(()=>{if(!T||x)return;let e=setTimeout(()=>b.current?.(),M);return()=>clearTimeout(e)},[T,x,M]);let N=e=>{m?.(e),e.key===`Escape`&&a&&!e.defaultPrevented&&a()},P=r??(S?(0,D.jsx)(j,{}):(0,D.jsx)(s,{name:k[e],size:24,color:`currentColor`})),F=A(i)?(0,D.jsx)(te,{variant:`tertiary`,size:`small`,onClick:i.onClick,children:i.label}):i;return(0,D.jsxs)(`div`,{role:C?`alert`:`status`,"aria-live":C?`assertive`:`polite`,className:[w.toast,w[e],l].filter(Boolean).join(` `),onMouseEnter:e=>{_(!0),u?.(e)},onMouseLeave:e=>{_(!1),d?.(e)},onFocus:e=>{y(!0),f?.(e)},onBlur:e=>{e.currentTarget.contains(e.relatedTarget)||y(!1),p?.(e)},onKeyDown:N,...h,children:[(0,D.jsx)(`span`,{className:w.icon,"aria-hidden":`true`,children:P}),(0,D.jsxs)(`div`,{className:w.content,children:[(0,D.jsx)(`p`,{className:w.title,children:t}),n&&(0,D.jsx)(`div`,{className:w.description,children:n}),i&&(0,D.jsx)(`div`,{className:w.action,children:F})]}),a&&(0,D.jsx)(ee,{variant:`tertiary`,size:`small`,className:w.close,icon:(0,D.jsx)(s,{name:`close`,size:16,color:`currentColor`}),"aria-label":c,onClick:a})]})},M.__docgenInfo={description:``,methods:[],displayName:`Toast`,props:{intent:{required:!1,tsType:{name:`union`,raw:`'neutral' | 'informative' | 'success' | 'warning' | 'error' | 'loading'`,elements:[{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'informative'`},{name:`literal`,value:`'success'`},{name:`literal`,value:`'warning'`},{name:`literal`,value:`'error'`},{name:`literal`,value:`'loading'`}]},description:`Intenção da mensagem. Define cores, ícone padrão e o papel ARIA.`,defaultValue:{value:`'neutral'`,computed:!1}},title:{required:!0,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:`Texto principal. Obrigatório.`},description:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:`Texto de apoio, abaixo do título.`},icon:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:`Substitui o ícone padrão da intenção.`},action:{required:!1,tsType:{name:`union`,raw:`ToastAction | React.ReactNode`,elements:[{name:`ToastAction`},{name:`ReactReactNode`,raw:`React.ReactNode`}]},description:"Ação rápida: `{ label, onClick }` vira um Button tertiary small; um ReactNode é renderizado como está."},onClose:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Se omitido, o botão de fechar não é exibido.`},duration:{required:!1,tsType:{name:`number`},description:"Tempo em ms até fechar sozinho (mínimo 5000). Ignorado em `loading`."},closeLabel:{required:!1,tsType:{name:`string`},description:`Rótulo acessível do botão de fechar.`,defaultValue:{value:`'Fechar notificação'`,computed:!1}}},composes:[`Omit`]}})),P=e({Alerta:()=>H,AutoDismiss:()=>Z,Carregando:()=>W,ComAcao:()=>q,ComDescricao:()=>K,ComFechar:()=>J,ComIconePersonalizado:()=>Y,Completo:()=>X,Erro:()=>U,Informativo:()=>B,Intencoes:()=>Q,Neutro:()=>z,SemDescricao:()=>G,Sucesso:()=>V,__namedExportsOrder:()=>$,default:()=>R}),F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,ne=t((()=>{F=n(r(),1),N(),I=i(),L=(0,I.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,"aria-hidden":`true`,children:(0,I.jsx)(`path`,{d:`M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15L6 16ZM10 21h4`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`,strokeLinejoin:`round`})}),R={title:`Components/Display & Feedback/Toast`,component:M,parameters:{layout:`centered`},argTypes:{intent:{control:`select`,options:[`neutral`,`informative`,`success`,`warning`,`error`,`loading`],description:"Intenção da mensagem. Define cores, ícone padrão e papel ARIA (`alert` em error, `status` nas demais).",table:{defaultValue:{summary:`neutral`}}},title:{control:`text`,description:`Texto principal. Obrigatório.`},description:{control:`text`,description:`Texto de apoio, abaixo do título.`},icon:{control:{type:`select`},options:[`Padrão da intenção`,`Sino`],mapping:{"Padrão da intenção":void 0,Sino:L},description:"Substitui o ícone padrão. Use `currentColor` nos SVGs."},action:{control:`object`,description:"Ação rápida `{ label, onClick }` ou ReactNode."},onClose:{action:`fechado`,description:`Se omitido, o botão fechar não aparece.`},duration:{control:`number`,description:"Fecha sozinho após N ms (mínimo 5000). Pausa no hover e no foco. Ignorado em `loading`."},closeLabel:{control:`text`,description:`Rótulo acessível do botão fechar.`}},args:{intent:`neutral`,title:`Pedido salvo`}},z={args:{intent:`neutral`,title:`Rascunho atualizado`,description:`Última edição às 14h32.`}},B={args:{intent:`informative`,title:`Nova versão disponível`,description:`Recarregue a página para atualizar.`}},V={args:{intent:`success`,title:`Pedido salvo`,description:`As alterações foram aplicadas.`}},H={args:{intent:`warning`,title:`Estoque baixo`,description:`Restam 3 unidades deste produto.`}},U={args:{intent:`error`,title:`Não foi possível salvar`,description:`Verifique sua conexão e tente novamente.`}},W={args:{intent:`loading`,title:`Enviando pedido`,description:`Isso pode levar alguns segundos.`}},G={args:{intent:`success`,title:`Produto publicado`}},K={args:{intent:`informative`,title:`Importação iniciada`,description:`Avisaremos quando terminar.`}},q={args:{intent:`neutral`,title:`Item removido`,action:{label:`Desfazer`,onClick:()=>void 0}}},J={args:{intent:`success`,title:`Pedido salvo`,onClose:()=>void 0}},Y={args:{intent:`informative`,title:`Você tem 2 avisos`,icon:L}},X={args:{intent:`error`,title:`Falha ao emitir nota`,description:`A SEFAZ não respondeu.`,action:{label:`Tentar de novo`,onClick:()=>void 0},onClose:()=>void 0}},Z={parameters:{docs:{description:{story:`Fecha sozinho após 5 segundos. Passe o mouse ou foque para pausar.`}}},render:e=>{let[t,n]=(0,F.useState)(!0);return t?(0,I.jsx)(M,{...e,onClose:()=>n(!1)}):(0,I.jsx)(`button`,{type:`button`,onClick:()=>n(!0),children:`Mostrar novamente`})},args:{intent:`success`,title:`Pedido salvo`,duration:5e3}},Q={parameters:{layout:`padded`},render:()=>(0,I.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`1rem`,maxWidth:`26rem`},children:[(0,I.jsx)(M,{intent:`neutral`,title:`Neutro`,description:`Mensagem sem ênfase.`}),(0,I.jsx)(M,{intent:`informative`,title:`Informativo`,description:`Algo que você deve saber.`}),(0,I.jsx)(M,{intent:`success`,title:`Sucesso`,description:`A ação foi concluída.`}),(0,I.jsx)(M,{intent:`warning`,title:`Alerta`,description:`Atenção a este ponto.`}),(0,I.jsx)(M,{intent:`error`,title:`Erro`,description:`Algo deu errado.`}),(0,I.jsx)(M,{intent:`loading`,title:`Carregando`,description:`Aguarde um instante.`})]})},$=[`Neutro`,`Informativo`,`Sucesso`,`Alerta`,`Erro`,`Carregando`,`SemDescricao`,`ComDescricao`,`ComAcao`,`ComFechar`,`ComIconePersonalizado`,`Completo`,`AutoDismiss`,`Intencoes`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    intent: 'neutral',
    title: 'Rascunho atualizado',
    description: 'Última edição às 14h32.'
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    intent: 'informative',
    title: 'Nova versão disponível',
    description: 'Recarregue a página para atualizar.'
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    intent: 'success',
    title: 'Pedido salvo',
    description: 'As alterações foram aplicadas.'
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    intent: 'warning',
    title: 'Estoque baixo',
    description: 'Restam 3 unidades deste produto.'
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    intent: 'error',
    title: 'Não foi possível salvar',
    description: 'Verifique sua conexão e tente novamente.'
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    intent: 'loading',
    title: 'Enviando pedido',
    description: 'Isso pode levar alguns segundos.'
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    intent: 'success',
    title: 'Produto publicado'
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    intent: 'informative',
    title: 'Importação iniciada',
    description: 'Avisaremos quando terminar.'
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    intent: 'neutral',
    title: 'Item removido',
    action: {
      label: 'Desfazer',
      onClick: () => undefined
    }
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    intent: 'success',
    title: 'Pedido salvo',
    onClose: () => undefined
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    intent: 'informative',
    title: 'Você tem 2 avisos',
    icon: IconeSino
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    intent: 'error',
    title: 'Falha ao emitir nota',
    description: 'A SEFAZ não respondeu.',
    action: {
      label: 'Tentar de novo',
      onClick: () => undefined
    },
    onClose: () => undefined
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'Fecha sozinho após 5 segundos. Passe o mouse ou foque para pausar.'
      }
    }
  },
  render: args => {
    const [aberto, setAberto] = useState(true);
    return aberto ? <Toast {...args} onClose={() => setAberto(false)} /> : <button type="button" onClick={() => setAberto(true)}>Mostrar novamente</button>;
  },
  args: {
    intent: 'success',
    title: 'Pedido salvo',
    duration: 5000
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: 'padded'
  },
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    maxWidth: '26rem'
  }}>
      <Toast intent="neutral" title="Neutro" description="Mensagem sem ênfase." />
      <Toast intent="informative" title="Informativo" description="Algo que você deve saber." />
      <Toast intent="success" title="Sucesso" description="A ação foi concluída." />
      <Toast intent="warning" title="Alerta" description="Atenção a este ponto." />
      <Toast intent="error" title="Erro" description="Algo deu errado." />
      <Toast intent="loading" title="Carregando" description="Aguarde um instante." />
    </div>
}`,...Q.parameters?.docs?.source}}}}));ne();export{H as Alerta,Z as AutoDismiss,W as Carregando,q as ComAcao,K as ComDescricao,J as ComFechar,Y as ComIconePersonalizado,X as Completo,U as Erro,B as Informativo,Q as Intencoes,z as Neutro,G as SemDescricao,V as Sucesso,$ as __namedExportsOrder,R as default,ne as n,P as t};