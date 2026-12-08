import{a as e,i as t,s as n}from"./preload-helper-CxWOkEOm.js";import{lt as r}from"./iframe-DFjfHogP.js";import{t as i}from"./jsx-runtime-CvrI17ha.js";import{t as a}from"./ButtonIcon-DsHMSlu5.js";import{t as o}from"./ButtonIcon-sRzLGnvs.js";import{r as s,t as c}from"./Icon-CVAa5Ds2.js";var l,u,d,f,p,m,h,g=t((()=>{l=`_wrapper_1bhjo_7`,u=`_tooltip_1bhjo_12`,d=`_top_1bhjo_48`,f=`_bottom_1bhjo_61`,p=`_left_1bhjo_74`,m=`_right_1bhjo_87`,h={wrapper:l,tooltip:u,top:d,bottom:f,left:p,right:m}})),_,v,y,b=t((()=>{_=n(r(),1),g(),v=i(),y=({content:e,children:t,placement:n=`top`,open:r,defaultOpen:i=!1,onOpenChange:a,id:o,delay:s=0,className:c,...l})=>{let u=(0,_.useId)(),d=o??u,f=r!==void 0,[p,m]=(0,_.useState)(i),g=f?r:p,y=(0,_.useRef)(void 0),b=()=>{y.current!==void 0&&(clearTimeout(y.current),y.current=void 0)},x=(0,_.useCallback)(e=>{f||m(e),a?.(e)},[f,a]),S=()=>{b(),s>0?y.current=setTimeout(()=>x(!0),s):x(!0)},C=()=>{b(),g&&x(!1)};(0,_.useEffect)(()=>b,[]),(0,_.useEffect)(()=>{if(!g)return;let e=e=>{e.key===`Escape`&&x(!1)};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[g,x]);let w=g?d:void 0,T=_.isValidElement(t),E=t;if(T){let e=t,n=[e.props[`aria-describedby`],w].filter(Boolean).join(` `)||void 0;E=_.cloneElement(e,{"aria-describedby":n})}let D=T?{}:{tabIndex:0,"aria-describedby":w};return(0,v.jsxs)(`span`,{className:[h.wrapper,c].filter(Boolean).join(` `),onMouseEnter:S,onMouseLeave:C,onFocus:S,onBlur:C,...D,...l,children:[E,g&&(0,v.jsx)(`span`,{id:d,role:`tooltip`,className:`${h.tooltip} ${h[n]}`,children:e})]})},y.__docgenInfo={description:``,methods:[],displayName:`Tooltip`,props:{content:{required:!0,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:`Texto curto exibido no balão. Não use conteúdo interativo.`},children:{required:!0,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:"Gatilho. Se for um elemento React, recebe `aria-describedby` diretamente."},placement:{required:!1,tsType:{name:`union`,raw:`'top' | 'bottom' | 'left' | 'right'`,elements:[{name:`literal`,value:`'top'`},{name:`literal`,value:`'bottom'`},{name:`literal`,value:`'left'`},{name:`literal`,value:`'right'`}]},description:`Lado do gatilho em que o balão aparece. A seta fica na borda voltada ao gatilho.`,defaultValue:{value:`'top'`,computed:!1}},open:{required:!1,tsType:{name:`boolean`},description:`Visibilidade controlada.`},defaultOpen:{required:!1,tsType:{name:`boolean`},description:`Visibilidade inicial (modo não controlado).`,defaultValue:{value:`false`,computed:!1}},onOpenChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(open: boolean) => void`,signature:{arguments:[{type:{name:`boolean`},name:`open`}],return:{name:`void`}}},description:`Chamado quando o balão pede para abrir ou fechar.`},id:{required:!1,tsType:{name:`string`},description:"Id do balão. Padrão: gerado por `useId`."},delay:{required:!1,tsType:{name:`number`},description:`Atraso (ms) para abrir no hover/foco.`,defaultValue:{value:`0`,computed:!1}}},composes:[`Omit`]}})),x=e({ComIconeDeAjuda:()=>D,Controlado:()=>O,Playground:()=>T,Posicoes:()=>E,__namedExportsOrder:()=>k,default:()=>w}),S,C,w,T,E,D,O,k,A=t((()=>{S=n(r(),1),b(),s(),o(),C=i(),w={title:`Components/Display & Feedback/Tooltip`,component:y,parameters:{layout:`centered`},argTypes:{content:{control:`text`,description:`Texto curto exibido no balão.`},placement:{control:`select`,options:[`top`,`bottom`,`left`,`right`],description:`Lado do gatilho em que o balão aparece. A seta fica na borda voltada ao gatilho.`,table:{defaultValue:{summary:`top`}}},open:{control:`boolean`,description:`Visibilidade controlada.`},defaultOpen:{control:`boolean`,description:`Visibilidade inicial (não controlado).`},delay:{control:`number`,description:`Atraso em milissegundos para abrir.`},id:{control:`text`,description:`Id do balão. Padrão: gerado automaticamente.`}},args:{content:`Texto da dica`,placement:`top`},decorators:[e=>(0,C.jsx)(`div`,{style:{padding:`4rem 8rem`},children:(0,C.jsx)(e,{})})]},T={render:e=>(0,C.jsx)(y,{...e,children:(0,C.jsx)(`button`,{type:`button`,children:`Passe o mouse ou foque`})})},E={name:`Posições`,parameters:{layout:`padded`},render:()=>(0,C.jsx)(`div`,{style:{display:`flex`,gap:`8rem`,padding:`3rem 10rem`},children:[`top`,`bottom`,`left`,`right`].map(e=>(0,C.jsx)(y,{content:`Balão ${e}`,placement:e,defaultOpen:!0,children:(0,C.jsx)(`button`,{type:`button`,children:e})},e))})},D={name:`Com ícone de ajuda`,render:()=>(0,C.jsx)(y,{content:`Explica o que significa este campo`,children:(0,C.jsx)(a,{"aria-label":`Ajuda`,icon:(0,C.jsx)(c,{name:`add`,size:16,color:`currentColor`})})})},O={render:()=>{let[e,t]=(0,S.useState)(!1);return(0,C.jsxs)(`div`,{style:{display:`flex`,gap:`1rem`,alignItems:`center`},children:[(0,C.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:e?`Esconder dica`:`Mostrar dica`}),(0,C.jsx)(y,{content:`Dica controlada`,open:e,onOpenChange:t,children:(0,C.jsx)(`span`,{children:`Termo com dica`})})]})}},k=[`Playground`,`Posicoes`,`ComIconeDeAjuda`,`Controlado`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: args => <Tooltip {...args}>
      <button type="button">Passe o mouse ou foque</button>
    </Tooltip>
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Posições',
  parameters: {
    layout: 'padded'
  },
  render: () => <div style={{
    display: 'flex',
    gap: '8rem',
    padding: '3rem 10rem'
  }}>
      {(['top', 'bottom', 'left', 'right'] as const).map(placement => <Tooltip key={placement} content={\`Balão \${placement}\`} placement={placement} defaultOpen>
          <button type="button">{placement}</button>
        </Tooltip>)}
    </div>
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Com ícone de ajuda',
  render: () => <Tooltip content="Explica o que significa este campo">
      <ButtonIcon aria-label="Ajuda" icon={<Icon name="add" size={16} color="currentColor" />} />
    </Tooltip>
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [open, setOpen] = useState(false);
    return <div style={{
      display: 'flex',
      gap: '1rem',
      alignItems: 'center'
    }}>
        <button type="button" onClick={() => setOpen(v => !v)}>
          {open ? 'Esconder dica' : 'Mostrar dica'}
        </button>
        <Tooltip content="Dica controlada" open={open} onOpenChange={setOpen}>
          <span>Termo com dica</span>
        </Tooltip>
      </div>;
  }
}`,...O.parameters?.docs?.source}}}}));A();export{D as ComIconeDeAjuda,O as Controlado,T as Playground,E as Posicoes,k as __namedExportsOrder,w as default,A as n,x as t};