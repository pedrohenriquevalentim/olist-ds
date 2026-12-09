import{a as e,i as t,s as n}from"./preload-helper-CxWOkEOm.js";import{lt as r}from"./iframe-B4ssgMOS.js";import{t as i}from"./jsx-runtime-CvrI17ha.js";import{t as a}from"./Button-Cp5ZPXDe.js";import{t as o}from"./Button-BbtxN6Cs.js";var s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M=t((()=>{s=`_card_j6ryi_7`,c=`_surface_padrao_j6ryi_28`,l=`_surface_sutil_j6ryi_32`,u=`_surface_destaque_j6ryi_36`,d=`_layout_horizontal_j6ryi_48`,f=`_media_j6ryi_56`,p=`_layout_vertical_j6ryi_61`,m=`_paddingNone_j6ryi_83`,h=`_content_j6ryi_83`,g=`_paddingCompact_j6ryi_87`,_=`_paddingDefault_j6ryi_91`,v=`_paddingComfortable_j6ryi_95`,y=`_header_j6ryi_116`,b=`_texts_j6ryi_123`,x=`_title_j6ryi_131`,S=`_description_j6ryi_142`,C=`_action_j6ryi_153`,w=`_body_j6ryi_159`,T=`_footer_j6ryi_163`,E=`_divider_j6ryi_169`,D=`_footerContent_j6ryi_177`,O=`_interactive_j6ryi_189`,k=`_selected_j6ryi_205`,A=`_disabled_j6ryi_218`,j={card:s,surface_padrao:c,surface_sutil:l,surface_destaque:u,layout_horizontal:d,"layout_horizontal-invertido":`_layout_horizontal-invertido_j6ryi_52`,media:f,layout_vertical:p,paddingNone:m,content:h,paddingCompact:g,paddingDefault:_,paddingComfortable:v,header:y,texts:b,title:x,description:S,action:C,body:w,footer:T,divider:E,footerContent:D,interactive:O,selected:k,disabled:A}})),N,P,F,I=t((()=>{r(),M(),N=i(),P={none:j.paddingNone,compact:j.paddingCompact,default:j.paddingDefault,comfortable:j.paddingComfortable},F=({surface:e=`padrao`,layout:t=`vertical`,padding:n=`default`,title:r,titleAs:i=`h3`,description:a,media:o,action:s,footer:c,showDivider:l=!1,selected:u=!1,selectable:d,disabled:f=!1,children:p,className:m,onClick:h,onKeyDown:g,..._})=>{let v=!!h||!!d,y=d??(h?`button`:void 0),b=e=>{g?.(e),!(!v||f||e.defaultPrevented||e.target!==e.currentTarget)&&(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),e.currentTarget.click())},x=e=>{f||h?.(e)},S={};d?S[`aria-checked`]=u:h&&u&&(S[`aria-pressed`]=!0);let C=!!(r||a||s),w=[j.card,j[`surface_${e}`],j[`layout_${t}`],P[n],v&&j.interactive,u&&j.selected,f&&j.disabled,m].filter(Boolean).join(` `);return(0,N.jsxs)(`div`,{role:y,tabIndex:v?f?-1:0:void 0,"aria-disabled":f||void 0,...S,className:w,onClick:x,onKeyDown:b,..._,children:[o&&(0,N.jsx)(`div`,{className:j.media,children:o}),(0,N.jsxs)(`div`,{className:j.content,children:[C&&(0,N.jsxs)(`div`,{className:j.header,children:[(0,N.jsxs)(`div`,{className:j.texts,children:[r&&(0,N.jsx)(i,{className:j.title,children:r}),a&&(0,N.jsx)(`p`,{className:j.description,children:a})]}),s&&(0,N.jsx)(`div`,{className:j.action,children:s})]}),p&&(0,N.jsx)(`div`,{className:j.body,children:p}),c&&(0,N.jsxs)(`div`,{className:j.footer,children:[l&&(0,N.jsx)(`hr`,{className:j.divider}),(0,N.jsx)(`div`,{className:j.footerContent,children:c})]})]})]})},F.__docgenInfo={description:``,methods:[],displayName:`ContentCard`,props:{surface:{required:!1,tsType:{name:`union`,raw:`'padrao' | 'sutil' | 'destaque'`,elements:[{name:`literal`,value:`'padrao'`},{name:`literal`,value:`'sutil'`},{name:`literal`,value:`'destaque'`}]},description:"Superfície do card: container (`padrao`), system (`sutil`) ou degradê suave (`destaque`).",defaultValue:{value:`'padrao'`,computed:!1}},layout:{required:!1,tsType:{name:`union`,raw:`'vertical' | 'horizontal' | 'horizontal-invertido'`,elements:[{name:`literal`,value:`'vertical'`},{name:`literal`,value:`'horizontal'`},{name:`literal`,value:`'horizontal-invertido'`}]},description:"Posição da mídia: no topo (`vertical`) ou nas laterais (`horizontal`, `horizontal-invertido`).",defaultValue:{value:`'vertical'`,computed:!1}},padding:{required:!1,tsType:{name:`union`,raw:`'none' | 'compact' | 'default' | 'comfortable'`,elements:[{name:`literal`,value:`'none'`},{name:`literal`,value:`'compact'`},{name:`literal`,value:`'default'`},{name:`literal`,value:`'comfortable'`}]},description:"Espaçamento interno do conteúdo. `none` leva o conteúdo até a borda.",defaultValue:{value:`'default'`,computed:!1}},title:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:`Título do cabeçalho.`},titleAs:{required:!1,tsType:{name:`union`,raw:`'h2' | 'h3' | 'h4'`,elements:[{name:`literal`,value:`'h2'`},{name:`literal`,value:`'h3'`},{name:`literal`,value:`'h4'`}]},description:`Nível do título para manter a hierarquia da página.`,defaultValue:{value:`'h3'`,computed:!1}},description:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:`Descrição de apoio abaixo do título.`},media:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:`Mídia (imagem ou ilustração). Na horizontal tem largura fixa de 96px.`},action:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:`Ação do cabeçalho, como um ButtonIcon ou Link.`},footer:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:`Rodapé, geralmente com botões small.`},showDivider:{required:!1,tsType:{name:`boolean`},description:`Mostra um divisor acima do rodapé.`,defaultValue:{value:`false`,computed:!1}},selected:{required:!1,tsType:{name:`boolean`},description:`Marca o card como escolhido (borda de 2px).`,defaultValue:{value:`false`,computed:!1}},selectable:{required:!1,tsType:{name:`union`,raw:`'radio' | 'checkbox'`,elements:[{name:`literal`,value:`'radio'`},{name:`literal`,value:`'checkbox'`}]},description:"Torna o card selecionável: `radio` ou `checkbox`. Usa `selected` como valor."},disabled:{required:!1,tsType:{name:`boolean`},description:`Desabilita o card: atenua o conteúdo, remove a sombra e tira o foco.`,defaultValue:{value:`false`,computed:!1}},children:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:`Corpo do card (slot).`}},composes:[`Omit`]}})),ee=e({Clicavel:()=>Y,ComMidiaERodape:()=>U,Desabilitado:()=>Z,Destaque:()=>q,Horizontal:()=>W,HorizontalInvertido:()=>G,Paddings:()=>J,Padrao:()=>H,Selecionavel:()=>X,Sutil:()=>K,__namedExportsOrder:()=>Q,default:()=>V}),L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$=t((()=>{L=n(r(),1),I(),o(),R=i(),z=()=>(0,R.jsx)(`div`,{role:`img`,"aria-label":`Imagem de exemplo`,style:{width:`100%`,height:`100%`,background:`linear-gradient(135deg, var(--color-background-feedback-brand-subtle), var(--color-background-feedback-informative-subtle))`}}),B=()=>(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(a,{size:`small`,variant:`secondary`,label:`Cancelar`}),(0,R.jsx)(a,{size:`small`,variant:`primary`,label:`Salvar`})]}),V={title:`Organisms/ContentCard`,component:F,parameters:{layout:`padded`},decorators:[e=>(0,R.jsx)(`div`,{style:{maxWidth:`30rem`},children:(0,R.jsx)(e,{})})],argTypes:{surface:{control:`select`,options:[`padrao`,`sutil`,`destaque`],description:`Superfície do card.`,table:{defaultValue:{summary:`padrao`}}},layout:{control:`select`,options:[`vertical`,`horizontal`,`horizontal-invertido`],description:`Posição da mídia. Na horizontal a mídia tem 96px fixos.`,table:{defaultValue:{summary:`vertical`}}},padding:{control:`select`,options:[`none`,`compact`,`default`,`comfortable`],description:`Espaçamento interno: 0, 12px, 16px ou 24px.`,table:{defaultValue:{summary:`default`}}},title:{control:`text`,description:`Título do cabeçalho.`},titleAs:{control:`select`,options:[`h2`,`h3`,`h4`],table:{defaultValue:{summary:`h3`}}},description:{control:`text`,description:`Descrição de apoio.`},showDivider:{control:`boolean`,description:`Divisor acima do rodapé.`},selected:{control:`boolean`,description:`Card escolhido (borda de 2px).`},selectable:{control:`select`,options:[void 0,`radio`,`checkbox`],description:`Torna o card selecionável.`},disabled:{control:`boolean`,description:`Desabilita o card.`},media:{control:!1,description:`Slot de mídia (ReactNode).`},action:{control:!1,description:`Slot de ação do cabeçalho (ReactNode).`},footer:{control:!1,description:`Slot de rodapé (ReactNode).`},children:{control:!1,description:`Slot de corpo (ReactNode).`}},args:{surface:`padrao`,layout:`vertical`,padding:`default`,title:`Título do card`,description:`Descrição de apoio com até duas linhas.`}},H={args:{children:(0,R.jsx)(`p`,{style:{margin:0},children:`Conteúdo do corpo do card.`})}},U={args:{media:(0,R.jsx)(z,{}),footer:(0,R.jsx)(B,{}),showDivider:!0,children:(0,R.jsx)(`p`,{style:{margin:0},children:`Conteúdo do corpo do card.`})}},W={args:{layout:`horizontal`,media:(0,R.jsx)(z,{})}},G={args:{layout:`horizontal-invertido`,media:(0,R.jsx)(z,{})}},K={args:{surface:`sutil`}},q={args:{surface:`destaque`,footer:(0,R.jsx)(B,{})}},J={render:e=>(0,R.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--shape-spacing-x2-16px)`},children:[`none`,`compact`,`default`,`comfortable`].map(t=>(0,R.jsx)(F,{...e,padding:t,title:`padding: ${t}`},t))})},Y={args:{onClick:()=>{},title:`Card clicável`,description:`Use Tab para focar e Enter ou Espaço para abrir.`}},X={render:e=>(0,R.jsx)(()=>{let[t,n]=(0,L.useState)(`mensal`);return(0,R.jsx)(`div`,{role:`radiogroup`,"aria-label":`Plano`,style:{display:`flex`,flexDirection:`column`,gap:`var(--shape-spacing-x2-16px)`},children:[`mensal`,`anual`].map(r=>(0,R.jsx)(F,{...e,title:`Plano ${r}`,selectable:`radio`,selected:t===r,onClick:()=>n(r)},r))})},{})},Z={args:{onClick:()=>{},disabled:!0,title:`Card desabilitado`}},Q=[`Padrao`,`ComMidiaERodape`,`Horizontal`,`HorizontalInvertido`,`Sutil`,`Destaque`,`Paddings`,`Clicavel`,`Selecionavel`,`Desabilitado`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    children: <p style={{
      margin: 0
    }}>Conteúdo do corpo do card.</p>
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    media: <MidiaMock />,
    footer: <Rodape />,
    showDivider: true,
    children: <p style={{
      margin: 0
    }}>Conteúdo do corpo do card.</p>
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'horizontal',
    media: <MidiaMock />
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'horizontal-invertido',
    media: <MidiaMock />
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    surface: 'sutil'
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    surface: 'destaque',
    footer: <Rodape />
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--shape-spacing-x2-16px)'
  }}>
      {(['none', 'compact', 'default', 'comfortable'] as const).map(padding => <ContentCard key={padding} {...args} padding={padding} title={\`padding: \${padding}\`} />)}
    </div>
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    onClick: () => {},
    title: 'Card clicável',
    description: 'Use Tab para focar e Enter ou Espaço para abrir.'
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: args => {
    const Host = () => {
      const [escolhido, setEscolhido] = useState('mensal');
      return <div role="radiogroup" aria-label="Plano" style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--shape-spacing-x2-16px)'
      }}>
          {['mensal', 'anual'].map(plano => <ContentCard key={plano} {...args} title={\`Plano \${plano}\`} selectable="radio" selected={escolhido === plano} onClick={() => setEscolhido(plano)} />)}
        </div>;
    };
    return <Host />;
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    onClick: () => {},
    disabled: true,
    title: 'Card desabilitado'
  }
}`,...Z.parameters?.docs?.source}}}}));$();export{Y as Clicavel,U as ComMidiaERodape,Z as Desabilitado,q as Destaque,W as Horizontal,G as HorizontalInvertido,J as Paddings,H as Padrao,X as Selecionavel,K as Sutil,Q as __namedExportsOrder,V as default,$ as n,ee as t};