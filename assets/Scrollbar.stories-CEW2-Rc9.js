import{a as e,i as t}from"./preload-helper-CxWOkEOm.js";import{lt as n}from"./iframe-DFjfHogP.js";import{t as r}from"./jsx-runtime-CvrI17ha.js";var i,a,o,s,c,l=t((()=>{i=`_scrollbar_1bl5k_4`,a=`_vertical_1bl5k_10`,o=`_horizontal_1bl5k_15`,s=`_both_1bl5k_20`,c={scrollbar:i,vertical:a,horizontal:o,both:s}})),u,d,f=t((()=>{n(),l(),u=r(),d=({orientation:e=`vertical`,children:t,className:n,...r})=>(0,u.jsx)(`div`,{role:`region`,tabIndex:0,...r,className:[c.scrollbar,c[e],n].filter(Boolean).join(` `),children:t}),d.__docgenInfo={description:``,methods:[],displayName:`Scrollbar`,props:{"aria-label":{required:!0,tsType:{name:`string`},description:`Rótulo acessível da região rolável. Obrigatório: é o que o leitor de tela anuncia.`},orientation:{required:!1,tsType:{name:`union`,raw:`'vertical' | 'horizontal' | 'both'`,elements:[{name:`literal`,value:`'vertical'`},{name:`literal`,value:`'horizontal'`},{name:`literal`,value:`'both'`}]},description:`Eixo de rolagem.`,defaultValue:{value:`'vertical'`,computed:!1}},children:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:`Conteúdo que excede o espaço disponível.`}}}})),p=e({AmbosOsEixos:()=>y,Horizontal:()=>v,Vertical:()=>_,__namedExportsOrder:()=>b,default:()=>g}),m,h,g,_,v,y,b,x=t((()=>{n(),f(),m=r(),h=Array.from({length:14},(e,t)=>(0,m.jsxs)(`p`,{style:{fontFamily:`var(--font-family-jakarta)`,fontSize:`var(--text-paragraph-font-size)`,margin:`0 0 1rem`,color:`var(--text-paragraph-color)`},children:[`Pedido `,1001+t,`: separação concluída e aguardando coleta da transportadora fictícia. Confira os itens, a nota fiscal e o endereço de entrega antes de liberar o envio ao cliente.`]},t)),g={title:`Components/Layout/Scrollbar`,component:d,argTypes:{orientation:{control:{type:`select`},options:[`vertical`,`horizontal`,`both`],description:`Eixo de rolagem da região.`},"aria-label":{control:`text`,description:`Rótulo acessível da região (obrigatório).`},className:{control:`text`,description:`Classe para definir altura ou largura da área.`},children:{control:!1,description:`Conteúdo que excede o espaço disponível.`}},args:{"aria-label":`Pedidos recentes`,orientation:`vertical`}},_={render:e=>(0,m.jsx)(d,{...e,style:{height:`15rem`,width:`28rem`},children:h})},v={args:{orientation:`horizontal`,"aria-label":`Faixa de produtos`},render:e=>(0,m.jsx)(d,{...e,style:{width:`28rem`},children:(0,m.jsx)(`div`,{style:{display:`flex`,gap:`1rem`,width:`max-content`,paddingBottom:`0.5rem`},children:Array.from({length:12},(e,t)=>(0,m.jsxs)(`div`,{style:{fontFamily:`var(--font-family-jakarta)`,fontSize:`var(--text-paragraph-font-size)`,padding:`1rem`,color:`var(--text-paragraph-color)`,whiteSpace:`nowrap`},children:[`Produto fictício `,t+1]},t))})})},y={args:{orientation:`both`,"aria-label":`Tabela de estoque`},render:e=>(0,m.jsx)(d,{...e,style:{height:`12rem`,width:`24rem`},children:(0,m.jsx)(`div`,{style:{fontFamily:`var(--font-family-jakarta)`,fontSize:`var(--text-paragraph-font-size)`,width:`48rem`,color:`var(--text-paragraph-color)`},children:h})})},b=[`Vertical`,`Horizontal`,`AmbosOsEixos`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: args => <Scrollbar {...args} style={{
    height: '15rem',
    width: '28rem'
  }}>
      {paragrafos}
    </Scrollbar>
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'horizontal',
    'aria-label': 'Faixa de produtos'
  },
  render: args => <Scrollbar {...args} style={{
    width: '28rem'
  }}>
      <div style={{
      display: 'flex',
      gap: '1rem',
      width: 'max-content',
      paddingBottom: '0.5rem'
    }}>
        {Array.from({
        length: 12
      }, (_, i) => <div key={i} style={{
        fontFamily: 'var(--font-family-jakarta)',
        fontSize: 'var(--text-paragraph-font-size)',
        padding: '1rem',
        color: 'var(--text-paragraph-color)',
        whiteSpace: 'nowrap'
      }}>
            Produto fictício {i + 1}
          </div>)}
      </div>
    </Scrollbar>
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'both',
    'aria-label': 'Tabela de estoque'
  },
  render: args => <Scrollbar {...args} style={{
    height: '12rem',
    width: '24rem'
  }}>
      <div style={{
      fontFamily: 'var(--font-family-jakarta)',
      fontSize: 'var(--text-paragraph-font-size)',
      width: '48rem',
      color: 'var(--text-paragraph-color)'
    }}>{paragrafos}</div>
    </Scrollbar>
}`,...y.parameters?.docs?.source}}}}));x();export{y as AmbosOsEixos,v as Horizontal,_ as Vertical,b as __namedExportsOrder,g as default,x as n,p as t};