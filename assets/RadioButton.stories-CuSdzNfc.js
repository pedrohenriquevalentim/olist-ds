import{a as e,i as t,s as n}from"./preload-helper-CxWOkEOm.js";import{lt as r}from"./iframe-B4ssgMOS.js";import{t as i}from"./jsx-runtime-CvrI17ha.js";var a,o,s,c,l,u,d,f,p,m,h,g=t((()=>{a=`_wrapper_orcrz_7`,o=`_wrapperDisabled_orcrz_16`,s=`_boxArea_orcrz_24`,c=`_sizeMedium_orcrz_38`,l=`_sizeBig_orcrz_47`,u=`_input_orcrz_68`,d=`_box_orcrz_24`,f=`_labelText_orcrz_157`,p=`_group_orcrz_177`,m=`_legend_orcrz_183`,h={wrapper:a,wrapperDisabled:o,boxArea:s,sizeMedium:c,sizeBig:l,input:u,box:d,labelText:f,group:p,legend:m}})),_,v,y,b,x,S=t((()=>{_=n(r(),1),g(),v=i(),y=(0,_.createContext)(null),b=({label:e,size:t,disabled:n,className:r,id:i,name:a,value:o,checked:s,onChange:c,...l})=>{let u=(0,_.useContext)(y),d=(0,_.useId)(),f=i??d,p=t??u?.size??`small`,m=!!(n??u?.disabled),g=u?{name:u.name,checked:u.value!==void 0&&u.value===String(o),onChange:e=>{c?.(e),u.onChange(e)}}:{name:a,checked:s,onChange:c};return(0,v.jsxs)(`label`,{className:[h.wrapper,p===`medium`?h.sizeMedium:void 0,p===`big`?h.sizeBig:void 0,m?h.wrapperDisabled:void 0,r].filter(Boolean).join(` `),htmlFor:f,children:[(0,v.jsxs)(`span`,{className:h.boxArea,children:[(0,v.jsx)(`input`,{type:`radio`,id:f,className:h.input,disabled:m,value:o,...l,...g}),(0,v.jsx)(`span`,{className:h.box,"aria-hidden":`true`})]}),e!==void 0&&(0,v.jsx)(`span`,{className:h.labelText,children:e})]})},x=({legend:e,name:t,value:n,defaultValue:r,onChange:i,disabled:a=!1,size:o,className:s,children:c,...l})=>{let u=(0,_.useId)(),d=(0,_.useId)(),[f,p]=(0,_.useState)(r),m=n===void 0?f:n;return(0,v.jsx)(y.Provider,{value:{name:t??u,value:m,disabled:a,size:o,onChange:e=>{n===void 0&&p(e.target.value),i?.(e.target.value,e)}},children:(0,v.jsxs)(`div`,{role:`radiogroup`,"aria-labelledby":e?d:void 0,"aria-disabled":a||void 0,className:[h.group,s].filter(Boolean).join(` `),...l,children:[e&&(0,v.jsx)(`span`,{id:d,className:h.legend,children:e}),c]})})},b.__docgenInfo={description:``,methods:[],displayName:`RadioButton`,props:{label:{required:!1,tsType:{name:`string`},description:`Texto exibido ao lado do botão de opção.`},size:{required:!1,tsType:{name:`union`,raw:`'small' | 'medium' | 'big'`,elements:[{name:`literal`,value:`'small'`},{name:`literal`,value:`'medium'`},{name:`literal`,value:`'big'`}]},description:`Altura da área clicável: small 32px, medium 36px, big 40px. A caixa continua com 16px.`}},composes:[`Omit`]},x.__docgenInfo={description:``,methods:[],displayName:`RadioGroup`,props:{legend:{required:!1,tsType:{name:`string`},description:`Legenda do grupo (nome acessível do radiogroup).`},name:{required:!1,tsType:{name:`string`},description:`Nome compartilhado pelos inputs. Gerado automaticamente quando omitido.`},value:{required:!1,tsType:{name:`string`},description:`Valor selecionado (modo controlado).`},defaultValue:{required:!1,tsType:{name:`string`},description:`Valor inicial (modo não controlado).`},onChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(value: string, event: React.ChangeEvent<HTMLInputElement>) => void`,signature:{arguments:[{type:{name:`string`},name:`value`},{type:{name:`ReactChangeEvent`,raw:`React.ChangeEvent<HTMLInputElement>`,elements:[{name:`HTMLInputElement`}]},name:`event`}],return:{name:`void`}}},description:`Callback disparado ao selecionar uma opção.`},disabled:{required:!1,tsType:{name:`boolean`},description:`Desabilita todas as opções do grupo.`,defaultValue:{value:`false`,computed:!1}},size:{required:!1,tsType:{name:`union`,raw:`'small' | 'medium' | 'big'`,elements:[{name:`literal`,value:`'small'`},{name:`literal`,value:`'medium'`},{name:`literal`,value:`'big'`}]},description:`Tamanho aplicado às opções que não definem o próprio.`},children:{required:!0,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:``}},composes:[`Omit`]}})),C=e({Estados:()=>O,Grupo:()=>A,Playground:()=>D,Tamanhos:()=>k,__namedExportsOrder:()=>j,default:()=>E}),w,T,E,D,O,k,A,j,M=t((()=>{w=n(r(),1),S(),T=i(),E={title:`Components/Forms/RadioButton`,component:b,parameters:{layout:`centered`},argTypes:{label:{control:`text`,description:`Texto exibido ao lado do botão de opção.`},size:{control:`select`,options:[`small`,`medium`,`big`],description:`Altura da área clicável: small 32px, medium 36px, big 40px. A caixa visual continua com 16px.`,table:{defaultValue:{summary:`small`}}},checked:{control:`boolean`,description:`Define se a opção está selecionada (modo controlado).`},disabled:{control:`boolean`,description:`Desabilita a opção, bloqueando interações e alterando a aparência.`,table:{defaultValue:{summary:`false`}}},onChange:{action:`alterado`,description:`Callback disparado ao selecionar a opção.`}}},D={args:{label:`Opção`,value:`opcao`}},O={render:()=>(0,T.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:0},children:[(0,T.jsx)(b,{label:`Desmarcado — enabled`,value:`a`,name:`estados`}),(0,T.jsx)(b,{label:`Selecionado — enabled`,value:`b`,name:`estados-b`,defaultChecked:!0}),(0,T.jsx)(b,{label:`Desmarcado — disabled`,value:`c`,name:`estados-c`,disabled:!0}),(0,T.jsx)(b,{label:`Selecionado — disabled`,value:`d`,name:`estados-d`,disabled:!0,defaultChecked:!0})]}),parameters:{layout:`padded`}},k={render:()=>(0,T.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:0},children:[(0,T.jsx)(b,{size:`small`,label:`Small — 32px`,value:`s`,name:`tamanhos-s`}),(0,T.jsx)(b,{size:`medium`,label:`Medium — 36px`,value:`m`,name:`tamanhos-m`}),(0,T.jsx)(b,{size:`big`,label:`Big — 40px`,value:`b`,name:`tamanhos-b`})]}),parameters:{layout:`padded`}},A={name:`Grupo (RadioGroup)`,render:()=>{let[e,t]=(0,w.useState)(`correios`);return(0,T.jsxs)(x,{legend:`Forma de envio`,value:e,onChange:t,children:[(0,T.jsx)(b,{label:`Correios`,value:`correios`}),(0,T.jsx)(b,{label:`Transportadora`,value:`transportadora`}),(0,T.jsx)(b,{label:`Retirada na loja`,value:`retirada`}),(0,T.jsx)(b,{label:`Entrega indisponível`,value:`indisponivel`,disabled:!0})]})},parameters:{layout:`padded`,docs:{description:{story:'O `RadioGroup` renderiza `role="radiogroup"` com legenda e compartilha o `name` entre as opções. As setas movem e selecionam a opção; `Tab` entra e sai do grupo.'}}}},j=[`Playground`,`Estados`,`Tamanhos`,`Grupo`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Opção',
    value: 'opcao'
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 0
  }}>
      <RadioButton label="Desmarcado — enabled" value="a" name="estados" />
      <RadioButton label="Selecionado — enabled" value="b" name="estados-b" defaultChecked />
      <RadioButton label="Desmarcado — disabled" value="c" name="estados-c" disabled />
      <RadioButton label="Selecionado — disabled" value="d" name="estados-d" disabled defaultChecked />
    </div>,
  parameters: {
    layout: 'padded'
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 0
  }}>
      <RadioButton size="small" label="Small — 32px" value="s" name="tamanhos-s" />
      <RadioButton size="medium" label="Medium — 36px" value="m" name="tamanhos-m" />
      <RadioButton size="big" label="Big — 40px" value="b" name="tamanhos-b" />
    </div>,
  parameters: {
    layout: 'padded'
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Grupo (RadioGroup)',
  render: () => {
    const [frete, setFrete] = useState('correios');
    return <RadioGroup legend="Forma de envio" value={frete} onChange={setFrete}>
        <RadioButton label="Correios" value="correios" />
        <RadioButton label="Transportadora" value="transportadora" />
        <RadioButton label="Retirada na loja" value="retirada" />
        <RadioButton label="Entrega indisponível" value="indisponivel" disabled />
      </RadioGroup>;
  },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'O \`RadioGroup\` renderiza \`role="radiogroup"\` com legenda e compartilha o \`name\` entre as opções. As setas movem e selecionam a opção; \`Tab\` entra e sai do grupo.'
      }
    }
  }
}`,...A.parameters?.docs?.source}}}}));M();export{O as Estados,A as Grupo,D as Playground,k as Tamanhos,j as __namedExportsOrder,E as default,M as n,C as t};