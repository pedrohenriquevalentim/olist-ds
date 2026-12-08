import{a as e,i as t,s as n}from"./preload-helper-CxWOkEOm.js";import{lt as r}from"./iframe-DFjfHogP.js";import{t as i}from"./jsx-runtime-CvrI17ha.js";import{r as a,t as o}from"./Icon-CVAa5Ds2.js";var s,c,l,u,d,f,p,m,h,g=t((()=>{s=`_breadcrumb_160y1_7`,c=`_list_160y1_11`,l=`_item_160y1_23`,u=`_link_160y1_33`,d=`_current_160y1_53`,f=`_home_160y1_66`,p=`_iconWrapper_160y1_108`,m=`_separator_160y1_109`,h={breadcrumb:s,list:c,item:l,link:u,current:d,home:f,iconWrapper:p,separator:m}})),_,v,y,b=t((()=>{r(),g(),a(),_=i(),v=()=>(0,_.jsx)(`span`,{className:h.separator,"aria-hidden":`true`,"data-testid":`breadcrumb-separator`,children:(0,_.jsx)(o,{name:`chevron-right`,size:16,color:`currentColor`})}),y=({items:e,homeIcon:t,homeHref:n,homeLabel:r=`Início`,className:i,"aria-label":a=`Você está aqui`,...o})=>{let s=[h.breadcrumb,i].filter(Boolean).join(` `),c=e.length-1;return(0,_.jsx)(`nav`,{className:s,"aria-label":a,...o,children:(0,_.jsxs)(`ol`,{className:h.list,children:[t&&(0,_.jsxs)(`li`,{className:h.item,children:[(0,_.jsx)(`a`,{className:h.home,href:n,"aria-label":r,children:(0,_.jsx)(`span`,{className:h.iconWrapper,"aria-hidden":`true`,children:t})}),e.length>0&&(0,_.jsx)(v,{})]}),e.map((e,t)=>{let n=t===c,r=!e.href&&!!e.onClick;return(0,_.jsx)(`li`,{className:h.item,children:n?(0,_.jsx)(`span`,{className:h.current,"aria-current":`page`,children:e.label}):(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(`a`,{className:h.link,href:e.href,onClick:e.onClick,role:r?`link`:void 0,tabIndex:r?0:void 0,onKeyDown:r?e=>{e.key===`Enter`&&e.currentTarget.click()}:void 0,children:e.label}),(0,_.jsx)(v,{})]})},t)})]})})},y.__docgenInfo={description:``,methods:[],displayName:`Breadcrumb`,props:{items:{required:!0,tsType:{name:`Array`,elements:[{name:`BreadcrumbItem`}],raw:`BreadcrumbItem[]`},description:`Níveis da trilha, do mais alto ao mais baixo. O último é a página atual.`},homeIcon:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:`Ícone do item inicial (home). Quando omitido, o item inicial não é exibido.`},homeHref:{required:!1,tsType:{name:`string`},description:`Destino do item inicial.`},homeLabel:{required:!1,tsType:{name:`string`},description:`Nome acessível do item inicial.`,defaultValue:{value:`'Início'`,computed:!1}},"aria-label":{defaultValue:{value:`'Você está aqui'`,computed:!1},required:!1}}}})),x=e({CincoNiveis:()=>M,ComHome:()=>N,ComOnClick:()=>P,DoisNiveis:()=>k,Playground:()=>D,QuatroNiveis:()=>j,TresNiveis:()=>A,UmNivel:()=>O,__namedExportsOrder:()=>F,default:()=>E}),S,C,w,T,E,D,O,k,A,j,M,N,P,F,I=t((()=>{S=n(r(),1),b(),a(),C=i(),w=(0,C.jsx)(o,{name:`home`,size:16,color:`currentColor`}),T=[{label:`Produtos`,href:`#produtos`},{label:`Categorias`,href:`#categorias`},{label:`Calçados`,href:`#calcados`},{label:`Tênis`,href:`#tenis`},{label:`Tênis de corrida`}],E={title:`Components/Navigation/Breadcrumb`,component:y,parameters:{layout:`padded`},argTypes:{items:{control:`object`,description:"Níveis da trilha com `label` (ReactNode), `href` e `onClick` opcionais. O último é a página atual e não é clicável."},homeIcon:{control:{type:`select`},options:[`Nenhum`,`home`,`home-fill`],mapping:{Nenhum:void 0,home:(0,C.jsx)(o,{name:`home`,size:16,color:`currentColor`}),"home-fill":(0,C.jsx)(o,{name:`home-fill`,size:16,color:`currentColor`})},description:`Ícone do item inicial. Sem ele, o item inicial não é exibido.`},homeHref:{control:`text`,description:`Destino do item inicial.`},homeLabel:{control:`text`,description:`Nome acessível do item inicial.`,table:{defaultValue:{summary:`Início`}}},"aria-label":{control:`text`,description:`Nome acessível da navegação.`,table:{defaultValue:{summary:`Você está aqui`}}}}},D={args:{items:T.slice(0,3).map((e,t,n)=>t===n.length-1?{label:e.label}:e),homeIcon:w,homeHref:`#inicio`}},O={name:`1 nível`,args:{items:[{label:`Produtos`}]}},k={name:`2 níveis`,args:{items:[{label:`Produtos`,href:`#produtos`},{label:`Categorias`}]}},A={name:`3 níveis`,args:{items:[...T.slice(0,2),{label:`Calçados`}]}},j={name:`4 níveis`,args:{items:[...T.slice(0,3),{label:`Tênis`}]}},M={name:`5 níveis`,args:{items:T}},N={name:`Com item inicial (home)`,args:{homeIcon:w,homeHref:`#inicio`,items:[...T.slice(0,2),{label:`Calçados`}]}},P={name:`Com onClick (navegação via router)`,render:()=>{let[e,t]=S.useState(`Nenhum nível clicado`);return(0,C.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--shape-spacing-x2-16px)`},children:[(0,C.jsx)(y,{homeIcon:w,homeHref:`#inicio`,items:[{label:`Produtos`,href:`#produtos`,onClick:e=>{e.preventDefault(),t(`Produtos`)}},{label:`Categorias`,onClick:()=>t(`Categorias`)},{label:`Calçados`}]}),(0,C.jsxs)(`span`,{children:[`Último clique: `,e]})]})}},F=[`Playground`,`UmNivel`,`DoisNiveis`,`TresNiveis`,`QuatroNiveis`,`CincoNiveis`,`ComHome`,`ComOnClick`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    items: niveis.slice(0, 3).map((n, i, arr) => i === arr.length - 1 ? {
      label: n.label
    } : n),
    homeIcon,
    homeHref: '#inicio'
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: '1 nível',
  args: {
    items: [{
      label: 'Produtos'
    }]
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: '2 níveis',
  args: {
    items: [{
      label: 'Produtos',
      href: '#produtos'
    }, {
      label: 'Categorias'
    }]
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: '3 níveis',
  args: {
    items: [...niveis.slice(0, 2), {
      label: 'Calçados'
    }]
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: '4 níveis',
  args: {
    items: [...niveis.slice(0, 3), {
      label: 'Tênis'
    }]
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: '5 níveis',
  args: {
    items: niveis
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Com item inicial (home)',
  args: {
    homeIcon,
    homeHref: '#inicio',
    items: [...niveis.slice(0, 2), {
      label: 'Calçados'
    }]
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Com onClick (navegação via router)',
  render: () => {
    const [ultimo, setUltimo] = React.useState('Nenhum nível clicado');
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--shape-spacing-x2-16px)'
    }}>
        <Breadcrumb homeIcon={homeIcon} homeHref="#inicio" items={[{
        label: 'Produtos',
        href: '#produtos',
        onClick: e => {
          e.preventDefault();
          setUltimo('Produtos');
        }
      }, {
        label: 'Categorias',
        onClick: () => setUltimo('Categorias')
      }, {
        label: 'Calçados'
      }]} />
        <span>Último clique: {ultimo}</span>
      </div>;
  }
}`,...P.parameters?.docs?.source}}}}));I();export{M as CincoNiveis,N as ComHome,P as ComOnClick,k as DoisNiveis,D as Playground,j as QuatroNiveis,A as TresNiveis,O as UmNivel,F as __namedExportsOrder,E as default,I as n,x as t};