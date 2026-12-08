import{a as e,i as t,s as n}from"./preload-helper-CxWOkEOm.js";import{lt as r}from"./iframe-DFjfHogP.js";import{t as i}from"./jsx-runtime-CvrI17ha.js";var a,o,s,c,l,u,d,f,p,m,h,g=t((()=>{a=`_root_1t4pp_7`,o=`_vertical_1t4pp_15`,s=`_labelArea_1t4pp_24`,c=`_label_1t4pp_24`,l=`_tooltip_1t4pp_39`,u=`_control_1t4pp_49`,d=`_segment_1t4pp_64`,f=`_segmentSelected_1t4pp_100`,p=`_icon_1t4pp_123`,m=`_segmentLabel_1t4pp_131`,h={root:a,vertical:o,labelArea:s,label:c,tooltip:l,control:u,segment:d,segmentSelected:f,icon:p,segmentLabel:m}})),_,v,y,b=t((()=>{_=n(r(),1),g(),v=i(),y=({options:e,value:t,defaultValue:n,onChange:r,label:i,labelPosition:a=`horizontal`,tooltip:o,disabled:s=!1,name:c,className:l,onKeyDown:u,...d})=>{let f=(0,_.useId)(),[p,m]=(0,_.useState)(n),g=(0,_.useRef)([]),y=t===void 0?p:t,b=t=>s||!!e[t]?.disabled,x=n=>{let i=e[n];!i||b(n)||(t===void 0&&m(i.value),r?.(i.value))},S=e.findIndex(e=>e.value===y),C=e.findIndex((e,t)=>!b(t)),w=S>=0&&!b(S)?S:C,T=(t,n)=>{for(let r=1;r<=e.length;r+=1){let i=(t+n*r+e.length*r)%e.length;if(!b(i)){g.current[i]?.focus(),x(i);return}}},E=e=>{e<0||b(e)||(g.current[e]?.focus(),x(e))},D=(t,n)=>{switch(t.key){case`ArrowRight`:case`ArrowDown`:t.preventDefault(),T(n,1);break;case`ArrowLeft`:case`ArrowUp`:t.preventDefault(),T(n,-1);break;case`Home`:t.preventDefault(),E(e.findIndex((e,t)=>!b(t)));break;case`End`:{t.preventDefault();let n=e.length-1;for(;n>=0&&b(n);)--n;E(n);break}case` `:t.preventDefault(),x(n);break;default:}};return(0,v.jsxs)(`div`,{className:[h.root,a===`vertical`?h.vertical:void 0,l].filter(Boolean).join(` `),onKeyDown:u,...d,children:[(i!==void 0||o)&&(0,v.jsxs)(`div`,{className:h.labelArea,children:[i!==void 0&&(0,v.jsx)(`span`,{id:f,className:h.label,children:i}),o&&(0,v.jsx)(`span`,{className:h.tooltip,children:o})]}),(0,v.jsx)(`div`,{role:`radiogroup`,"aria-labelledby":i===void 0?void 0:f,"aria-disabled":s||void 0,"data-name":c,className:h.control,children:e.map((e,t)=>{let n=t===S;return(0,v.jsxs)(`button`,{ref:e=>{g.current[t]=e},type:`button`,role:`radio`,"aria-checked":n,disabled:b(t),tabIndex:t===w?0:-1,className:[h.segment,n?h.segmentSelected:void 0].filter(Boolean).join(` `),onClick:()=>x(t),onKeyDown:e=>D(e,t),children:[e.icon&&(0,v.jsx)(`span`,{className:h.icon,"aria-hidden":`true`,children:e.icon}),(0,v.jsx)(`span`,{className:h.segmentLabel,"data-label":e.label,children:e.label})]},e.value)})})]})},y.__docgenInfo={description:``,methods:[],displayName:`SegmentedButton`,props:{options:{required:!0,tsType:{name:`Array`,elements:[{name:`SegmentedButtonOption`}],raw:`SegmentedButtonOption[]`},description:`Opções do grupo (de 2 a 4).`},value:{required:!1,tsType:{name:`string`},description:`Valor selecionado (modo controlado).`},defaultValue:{required:!1,tsType:{name:`string`},description:`Valor inicial (modo não controlado).`},onChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(value: string) => void`,signature:{arguments:[{type:{name:`string`},name:`value`}],return:{name:`void`}}},description:`Callback disparado ao selecionar uma opção.`},label:{required:!1,tsType:{name:`string`},description:`Rótulo do grupo, também usado como nome acessível.`},labelPosition:{required:!1,tsType:{name:`union`,raw:`'horizontal' | 'vertical'`,elements:[{name:`literal`,value:`'horizontal'`},{name:`literal`,value:`'vertical'`}]},description:`Posição do rótulo: ao lado (horizontal) ou acima do controle (vertical).`,defaultValue:{value:`'horizontal'`,computed:!1}},tooltip:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:`Slot ao lado do rótulo, normalmente um ícone de ajuda com Tooltip.`},disabled:{required:!1,tsType:{name:`boolean`},description:`Desabilita todo o grupo.`,defaultValue:{value:`false`,computed:!1}},name:{required:!1,tsType:{name:`string`},description:`Nome do grupo, repassado como atributo data-name do radiogroup.`}},composes:[`Omit`]}})),x=e({ComIcones:()=>P,Controlado:()=>L,Desabilitado:()=>I,DoisSegmentos:()=>M,Playground:()=>j,RotuloVertical:()=>F,Tres:()=>N,__namedExportsOrder:()=>R,default:()=>A}),S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z=t((()=>{S=n(r(),1),b(),C=i(),w=(0,C.jsx)(`svg`,{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,"aria-hidden":`true`,children:(0,C.jsx)(`path`,{d:`M2 4h12M2 8h12M2 12h12`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`})}),T=(0,C.jsxs)(`svg`,{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,"aria-hidden":`true`,children:[(0,C.jsx)(`rect`,{x:`2`,y:`2`,width:`5`,height:`5`,stroke:`currentColor`,strokeWidth:`1.5`}),(0,C.jsx)(`rect`,{x:`9`,y:`2`,width:`5`,height:`5`,stroke:`currentColor`,strokeWidth:`1.5`}),(0,C.jsx)(`rect`,{x:`2`,y:`9`,width:`5`,height:`5`,stroke:`currentColor`,strokeWidth:`1.5`}),(0,C.jsx)(`rect`,{x:`9`,y:`9`,width:`5`,height:`5`,stroke:`currentColor`,strokeWidth:`1.5`})]}),E=(0,C.jsxs)(`svg`,{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,"aria-hidden":`true`,children:[(0,C.jsx)(`circle`,{cx:`8`,cy:`8`,r:`6`,stroke:`currentColor`,strokeWidth:`1.5`}),(0,C.jsx)(`path`,{d:`M6.5 6.5a1.5 1.5 0 1 1 2 1.4c-.4.2-.5.5-.5.9M8 11h.01`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`})]}),D={nenhum:void 0,lista:w,grade:T},O=[{value:`lista`,label:`Lista`},{value:`cards`,label:`Cards`}],k=[...O,{value:`tabela`,label:`Tabela`}],A={title:`Components/Forms/SegmentedButton`,component:y,parameters:{layout:`centered`},argTypes:{options:{control:`object`,description:`Opções do grupo (de 2 a 4): value, label, icon e disabled.`},value:{control:`text`,description:`Valor selecionado (modo controlado).`},defaultValue:{control:`text`,description:`Valor inicial (modo não controlado).`},label:{control:`text`,description:`Rótulo do grupo, também usado como nome acessível.`},labelPosition:{control:`radio`,options:[`horizontal`,`vertical`],description:`Posição do rótulo: ao lado ou acima do controle.`,table:{defaultValue:{summary:`horizontal`}}},tooltip:{control:`select`,options:[`nenhum`,`ajuda`],mapping:{nenhum:void 0,ajuda:E},description:`Slot ao lado do rótulo (ReactNode), normalmente um ícone com Tooltip.`},disabled:{control:`boolean`,description:`Desabilita todo o grupo.`,table:{defaultValue:{summary:`false`}}},onChange:{action:`alterado`,description:`Callback disparado ao selecionar uma opção.`}}},j={args:{label:`Visualização`,options:O,defaultValue:`lista`}},M={args:{label:`Visualização`,options:O,defaultValue:`lista`}},N={args:{label:`Visualização`,options:k,defaultValue:`cards`}},P={argTypes:{iconeLista:{control:`select`,options:Object.keys(D),mapping:D,description:`Ícone do primeiro segmento.`},iconeCards:{control:`select`,options:Object.keys(D),mapping:D,description:`Ícone do segundo segmento.`}},args:{iconeLista:w,iconeCards:T},render:({iconeLista:e,iconeCards:t,...n})=>(0,C.jsx)(y,{...n,label:`Visualização`,defaultValue:`lista`,options:[{value:`lista`,label:`Lista`,icon:e},{value:`cards`,label:`Cards`,icon:t}]})},F={args:{label:`Visualização`,labelPosition:`vertical`,tooltip:E,options:k,defaultValue:`lista`}},I={args:{label:`Visualização`,options:O,defaultValue:`lista`,disabled:!0}},L={render:()=>{let[e,t]=(0,S.useState)(`lista`);return(0,C.jsx)(y,{label:`Visualização`,options:O,value:e,onChange:t})}},R=[`Playground`,`DoisSegmentos`,`Tres`,`ComIcones`,`RotuloVertical`,`Desabilitado`,`Controlado`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Visualização',
    options: opcoesDois,
    defaultValue: 'lista'
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Visualização',
    options: opcoesDois,
    defaultValue: 'lista'
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Visualização',
    options: opcoesTres,
    defaultValue: 'cards'
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  argTypes: {
    iconeLista: {
      control: 'select',
      options: Object.keys(iconesMock),
      mapping: iconesMock,
      description: 'Ícone do primeiro segmento.'
    },
    iconeCards: {
      control: 'select',
      options: Object.keys(iconesMock),
      mapping: iconesMock,
      description: 'Ícone do segundo segmento.'
    }
  } as Story['argTypes'],
  args: {
    iconeLista: IconeLista,
    iconeCards: IconeGrade
  } as Story['args'],
  render: ({
    iconeLista,
    iconeCards,
    ...args
  }: Record<string, unknown>) => <SegmentedButton {...args as React.ComponentProps<typeof SegmentedButton>} label="Visualização" defaultValue="lista" options={[{
    value: 'lista',
    label: 'Lista',
    icon: iconeLista as React.ReactNode
  }, {
    value: 'cards',
    label: 'Cards',
    icon: iconeCards as React.ReactNode
  }]} />
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Visualização',
    labelPosition: 'vertical',
    tooltip: IconeAjuda,
    options: opcoesTres,
    defaultValue: 'lista'
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Visualização',
    options: opcoesDois,
    defaultValue: 'lista',
    disabled: true
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [valor, setValor] = useState('lista');
    return <SegmentedButton label="Visualização" options={opcoesDois} value={valor} onChange={setValor} />;
  }
}`,...L.parameters?.docs?.source}}}}));z();export{P as ComIcones,L as Controlado,I as Desabilitado,M as DoisSegmentos,j as Playground,F as RotuloVertical,N as Tres,R as __namedExportsOrder,A as default,z as n,x as t};