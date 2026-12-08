import{a as e,i as t,s as n}from"./preload-helper-CxWOkEOm.js";import{lt as r}from"./iframe-DFjfHogP.js";import{t as i}from"./jsx-runtime-CvrI17ha.js";import{r as a,t as o}from"./Icon-CVAa5Ds2.js";var s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D=t((()=>{s=`_stepper_10rs0_1`,c=`_horizontal_10rs0_9`,l=`_vertical_10rs0_14`,u=`_item_10rs0_21`,d=`_itemLast_10rs0_46`,f=`_step_10rs0_1`,p=`_stepButton_10rs0_70`,m=`_counter_10rs0_89`,h=`_counterNumber_10rs0_102`,g=`_upcoming_10rs0_110`,_=`_active_10rs0_116`,v=`_complete_10rs0_122`,y=`_content_10rs0_131`,b=`_titleRow_10rs0_143`,x=`_titleIcon_10rs0_150`,S=`_title_10rs0_143`,C=`_description_10rs0_185`,w=`_connector_10rs0_196`,T=`_srOnly_10rs0_218`,E={stepper:s,horizontal:c,vertical:l,item:u,itemLast:d,step:f,stepButton:p,counter:m,counterNumber:h,upcoming:g,active:_,complete:v,content:y,titleRow:b,titleIcon:x,title:S,description:C,connector:w,srOnly:T}})),O,k,A,j=t((()=>{r(),a(),D(),O=i(),k={complete:E.complete,active:E.active,upcoming:E.upcoming},A=({orientation:e=`horizontal`,steps:t,currentStep:n,onStepClick:r,className:i,...a})=>(0,O.jsx)(`ol`,{className:[E.stepper,e===`vertical`?E.vertical:E.horizontal,i].filter(Boolean).join(` `),"data-orientation":e,...a,children:t.map((e,i)=>{let a=i<n?`complete`:i===n?`active`:`upcoming`,s=i===t.length-1,c=a===`complete`&&typeof r==`function`,l=(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(`span`,{className:`${E.counter} ${k[a]}`,"aria-hidden":`true`,children:a===`complete`?(0,O.jsx)(o,{name:`check`,size:16}):(0,O.jsx)(`span`,{className:E.counterNumber,children:i+1})}),(0,O.jsxs)(`span`,{className:E.content,children:[(0,O.jsxs)(`span`,{className:E.titleRow,children:[e.icon!==void 0&&e.icon!==null&&(0,O.jsx)(`span`,{className:E.titleIcon,"aria-hidden":`true`,children:e.icon}),(0,O.jsxs)(`span`,{className:`${E.title} ${k[a]}`,children:[e.title,a===`complete`&&(0,O.jsx)(`span`,{className:E.srOnly,children:` concluída`}),a===`active`&&(0,O.jsx)(`span`,{className:E.srOnly,children:` atual`})]})]}),e.description!==void 0&&e.description!==null&&(0,O.jsx)(`span`,{className:E.description,children:e.description})]})]});return(0,O.jsxs)(`li`,{className:`${E.item} ${s?E.itemLast:``}`.trim(),"aria-current":a===`active`?`step`:void 0,"data-status":a,children:[c?(0,O.jsx)(`button`,{type:`button`,className:`${E.step} ${E.stepButton}`,"aria-label":typeof e.title==`string`?`Ir para a etapa ${i+1}: ${e.title}`:`Ir para a etapa ${i+1}`,onClick:()=>r(i),children:l}):(0,O.jsx)(`div`,{className:E.step,children:l}),!s&&(0,O.jsx)(`span`,{className:E.connector,"aria-hidden":`true`})]},i)})}),A.__docgenInfo={description:``,methods:[],displayName:`Stepper`,props:{orientation:{required:!1,tsType:{name:`union`,raw:`'horizontal' | 'vertical'`,elements:[{name:`literal`,value:`'horizontal'`},{name:`literal`,value:`'vertical'`}]},description:`Direção da lista de etapas.`,defaultValue:{value:`'horizontal'`,computed:!1}},steps:{required:!0,tsType:{name:`Array`,elements:[{name:`StepperStep`}],raw:`StepperStep[]`},description:`Etapas do fluxo, em ordem.`},currentStep:{required:!0,tsType:{name:`number`},description:`Índice (a partir de 0) da etapa atual. Antes dela: concluídas; depois: próximas.`},onStepClick:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(index: number) => void`,signature:{arguments:[{type:{name:`number`},name:`index`}],return:{name:`void`}}},description:`Quando informado, etapas concluídas viram botões e disparam o callback com o índice.`}}}})),M=e({ComDescricao:()=>B,ComIcone:()=>H,Default:()=>R,Navegavel:()=>U,Vertical:()=>z,VerticalComDescricao:()=>V,__namedExportsOrder:()=>W,default:()=>L}),N,P,F,I,L,R,z,B,V,H,U,W,G=t((()=>{N=n(r(),1),j(),a(),P=i(),F=[{title:`Dados da loja`},{title:`Endereço`},{title:`Pagamento`},{title:`Revisão`}],I=[{title:`Dados da loja`,description:`Nome, CNPJ e contato`},{title:`Endereço`,description:`Onde a loja funciona`},{title:`Pagamento`,description:`Forma de recebimento`},{title:`Revisão`,description:`Confira antes de enviar`}],L={title:`Components/Navigation/Stepper`,component:A,parameters:{layout:`padded`},argTypes:{orientation:{control:`inline-radio`,options:[`horizontal`,`vertical`],description:`Direção da lista de etapas.`,table:{defaultValue:{summary:`horizontal`}}},steps:{control:`object`,description:"Lista de etapas com `title`, `description` e `icon` opcionais (aceitam ReactNode). O ícone aparece à esquerda do título, em 16px."},currentStep:{control:{type:`number`,min:0},description:`Índice (a partir de 0) da etapa atual. Antes: concluídas; depois: próximas.`},onStepClick:{action:`etapa-clicada`,description:`Quando informado, etapas concluídas viram botões e recebem o índice no clique.`}},args:{"aria-label":`Progresso do cadastro`,steps:F,currentStep:1}},R={args:{orientation:`horizontal`}},z={args:{orientation:`vertical`}},B={name:`Com descrição`,args:{steps:I,currentStep:2}},V={name:`Vertical com descrição`,args:{orientation:`vertical`,steps:I,currentStep:1}},H={name:`Com ícone no título`,args:{steps:[{title:`Carrinho`,description:`Itens revisados`,icon:(0,P.jsx)(o,{name:`package`,size:16})},{title:`Entrega`,description:`Escolha o endereço`,icon:(0,P.jsx)(o,{name:`package`,size:16})},{title:`Pagamento`,description:`Forma de pagamento`,icon:(0,P.jsx)(o,{name:`package`,size:16})},{title:`Confirmação`,description:`Revise e finalize`,icon:(0,P.jsx)(o,{name:`package`,size:16})}],currentStep:1}},U={name:`Navegável`,render:e=>{let[t,n]=(0,N.useState)(2);return(0,P.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`1.5rem`},children:[(0,P.jsx)(A,{...e,steps:I,currentStep:t,onStepClick:e=>n(e)}),(0,P.jsxs)(`div`,{style:{display:`flex`,gap:`0.5rem`},children:[(0,P.jsx)(`button`,{type:`button`,disabled:t===0,onClick:()=>n(e=>e-1),children:`Voltar`}),(0,P.jsx)(`button`,{type:`button`,disabled:t===I.length-1,onClick:()=>n(e=>e+1),children:`Avançar`})]})]})}},W=[`Default`,`Vertical`,`ComDescricao`,`VerticalComDescricao`,`ComIcone`,`Navegavel`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'horizontal'
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'vertical'
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Com descrição',
  args: {
    steps: etapasComDescricao,
    currentStep: 2
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Vertical com descrição',
  args: {
    orientation: 'vertical',
    steps: etapasComDescricao,
    currentStep: 1
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Com ícone no título',
  args: {
    steps: [{
      title: 'Carrinho',
      description: 'Itens revisados',
      icon: <Icon name="package" size={16} />
    }, {
      title: 'Entrega',
      description: 'Escolha o endereço',
      icon: <Icon name="package" size={16} />
    }, {
      title: 'Pagamento',
      description: 'Forma de pagamento',
      icon: <Icon name="package" size={16} />
    }, {
      title: 'Confirmação',
      description: 'Revise e finalize',
      icon: <Icon name="package" size={16} />
    }],
    currentStep: 1
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Navegável',
  render: args => {
    const [atual, setAtual] = useState(2);
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem'
    }}>
        <Stepper {...args} steps={etapasComDescricao} currentStep={atual} onStepClick={i => setAtual(i)} />
        <div style={{
        display: 'flex',
        gap: '0.5rem'
      }}>
          <button type="button" disabled={atual === 0} onClick={() => setAtual(a => a - 1)}>
            Voltar
          </button>
          <button type="button" disabled={atual === etapasComDescricao.length - 1} onClick={() => setAtual(a => a + 1)}>
            Avançar
          </button>
        </div>
      </div>;
  }
}`,...U.parameters?.docs?.source}}}}));G();export{B as ComDescricao,H as ComIcone,R as Default,U as Navegavel,z as Vertical,V as VerticalComDescricao,W as __namedExportsOrder,L as default,G as n,M as t};