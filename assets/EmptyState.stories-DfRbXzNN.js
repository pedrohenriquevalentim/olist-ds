import{a as e,i as t}from"./preload-helper-CxWOkEOm.js";import{lt as n}from"./iframe-DFjfHogP.js";import{t as r}from"./jsx-runtime-CvrI17ha.js";import{r as i,t as a}from"./Icon-CVAa5Ds2.js";import{t as o}from"./Button-C5wD5kZO.js";import{t as s}from"./Button-BLwg2JZ1.js";var c,l,u,d,f,p,m,h,g,_,v,y,b,x=t((()=>{c=`_emptyState_jelrv_7`,l=`_iconFrame_jelrv_19`,u=`_text_jelrv_31`,d=`_title_jelrv_39`,f=`_description_jelrv_50`,p=`_eyebrow_jelrv_61`,m=`_actions_jelrv_71`,h=`_primeiroUso_jelrv_83`,g=`_media_jelrv_89`,_=`_body_jelrv_100`,v=`_educativo_jelrv_121`,y=`_cards_jelrv_125`,b={emptyState:c,iconFrame:l,text:u,title:d,description:f,eyebrow:p,actions:m,primeiroUso:h,media:g,body:_,educativo:v,cards:y}})),S,C,w,T=t((()=>{n(),x(),i(),S=r(),C={vazio:`package-shopping`,"sem-resultado":`search`,erro:`alert-circle`,"sem-permissao":`lock`,sucesso:`check`},w=({tipo:e=`vazio`,title:t,description:n,titleAs:r=`h3`,icon:i,media:o,eyebrow:s,actions:c,children:l,className:u,...d})=>{let f=C[e],p=i??(f?(0,S.jsx)(a,{name:f,size:32,color:`currentColor`}):null),m=[b.emptyState,e===`primeiro-uso`&&b.primeiroUso,e===`educativo`&&b.educativo,u].filter(Boolean).join(` `),h=(0,S.jsxs)(`div`,{className:b.text,children:[e===`primeiro-uso`&&s&&(0,S.jsx)(`p`,{className:b.eyebrow,children:s}),(0,S.jsx)(r,{className:b.title,children:t}),n&&(0,S.jsx)(`p`,{className:b.description,children:n})]});return(0,S.jsx)(`div`,{role:e===`erro`?`alert`:void 0,className:m,...d,children:e===`primeiro-uso`?(0,S.jsxs)(S.Fragment,{children:[o&&(0,S.jsx)(`div`,{className:b.media,children:o}),(0,S.jsxs)(`div`,{className:b.body,children:[h,c&&(0,S.jsx)(`div`,{className:b.actions,children:c})]})]}):e===`educativo`?(0,S.jsxs)(S.Fragment,{children:[h,l&&(0,S.jsx)(`div`,{className:b.cards,children:l})]}):(0,S.jsxs)(S.Fragment,{children:[p&&(0,S.jsx)(`span`,{className:b.iconFrame,"aria-hidden":`true`,children:p}),h,c&&(0,S.jsx)(`div`,{className:b.actions,children:c})]})})},w.__docgenInfo={description:``,methods:[],displayName:`EmptyState`,props:{tipo:{required:!1,tsType:{name:`union`,raw:`| 'vazio'
| 'sem-resultado'
| 'erro'
| 'sem-permissao'
| 'sucesso'
| 'primeiro-uso'
| 'educativo'`,elements:[{name:`literal`,value:`'vazio'`},{name:`literal`,value:`'sem-resultado'`},{name:`literal`,value:`'erro'`},{name:`literal`,value:`'sem-permissao'`},{name:`literal`,value:`'sucesso'`},{name:`literal`,value:`'primeiro-uso'`},{name:`literal`,value:`'educativo'`}]},description:`Situação representada. Define o layout e o ícone padrão.`,defaultValue:{value:`'vazio'`,computed:!1}},title:{required:!0,tsType:{name:`string`},description:`Título do estado.`},description:{required:!1,tsType:{name:`string`},description:`Texto de apoio abaixo do título.`},titleAs:{required:!1,tsType:{name:`union`,raw:`'h2' | 'h3' | 'h4'`,elements:[{name:`literal`,value:`'h2'`},{name:`literal`,value:`'h3'`},{name:`literal`,value:`'h4'`}]},description:"Nível do título (`h2`, `h3` ou `h4`) para manter a hierarquia da página.",defaultValue:{value:`'h3'`,computed:!1}},icon:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:"Ícone do estado. Quando omitido, usa o ícone padrão do tipo. Use `currentColor` nos SVGs."},media:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:"Mídia do tipo `primeiro-uso` (imagem ou ilustração)."},eyebrow:{required:!1,tsType:{name:`string`},description:"Texto curto acima do título, só no tipo `primeiro-uso`."},actions:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:`Ações do estado: no máximo uma primária e uma secundária (Button size small).`},children:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:"Cards de apoio do tipo `educativo`."}},composes:[`Omit`]}})),E=e({Educativo:()=>L,Erro:()=>N,PrimeiroUso:()=>I,SemPermissao:()=>P,SemResultado:()=>M,Sucesso:()=>F,Vazio:()=>j,__namedExportsOrder:()=>R,default:()=>O}),D,O,k,A,j,M,N,P,F,I,L,R,z=t((()=>{T(),s(),D=r(),O={title:`Organisms/EmptyState`,component:w,parameters:{layout:`padded`},argTypes:{tipo:{control:`select`,options:[`vazio`,`sem-resultado`,`erro`,`sem-permissao`,`sucesso`,`primeiro-uso`,`educativo`],description:`Situação representada: define layout e ícone padrão.`,table:{defaultValue:{summary:`vazio`}}},title:{control:`text`,description:`Título do estado.`},description:{control:`text`,description:`Texto de apoio.`},titleAs:{control:`select`,options:[`h2`,`h3`,`h4`],table:{defaultValue:{summary:`h3`}}},icon:{control:!1,description:`Substitui o ícone padrão do tipo (ReactNode).`},media:{control:!1,description:"Mídia do tipo `primeiro-uso`."},eyebrow:{control:`text`,description:"Texto acima do título, só em `primeiro-uso`."},actions:{control:!1,description:`Ações: no máximo uma primária e uma secundária.`},children:{control:!1,description:"Cards de apoio do tipo `educativo`."}},args:{tipo:`vazio`,title:`Você ainda não tem registros`,description:`Quando você criar ou importar registros, eles aparecem aqui.`}},k=({label:e})=>(0,D.jsx)(o,{size:`small`,variant:`primary`,label:e}),A=({label:e})=>(0,D.jsx)(o,{size:`small`,variant:`secondary`,label:e}),j={args:{actions:(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(k,{label:`Criar registro`}),(0,D.jsx)(A,{label:`Importar`})]})}},M={args:{tipo:`sem-resultado`,title:`Nenhum resultado encontrado`,description:`Não achamos registros com esses filtros. Tente outros termos.`,actions:(0,D.jsx)(A,{label:`Limpar filtros`})}},N={args:{tipo:`erro`,title:`Não foi possível carregar`,description:`Houve um problema ao buscar as informações. Tente novamente.`,actions:(0,D.jsx)(k,{label:`Tentar novamente`})}},P={args:{tipo:`sem-permissao`,title:`Você não tem acesso a esta página`,description:`Peça a quem administra sua conta para liberar o acesso.`,actions:(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(k,{label:`Voltar ao início`}),(0,D.jsx)(A,{label:`Falar com o administrador`})]})}},F={args:{tipo:`sucesso`,title:`Tudo certo`,description:`A operação foi concluída com sucesso.`,actions:(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(k,{label:`Ver registro`}),(0,D.jsx)(A,{label:`Criar outro`})]})}},I={args:{tipo:`primeiro-uso`,eyebrow:`Primeiros passos`,title:`Comece por aqui`,description:`Explique em uma ou duas frases o que esta área faz e qual é o primeiro passo.`,media:(0,D.jsx)(`div`,{role:`img`,"aria-label":`Imagem de exemplo`,style:{width:`12rem`,height:`9rem`,background:`linear-gradient(135deg, var(--color-background-feedback-brand-subtle), var(--color-background-feedback-informative-subtle))`}}),actions:(0,D.jsx)(k,{label:`Começar`})}},L={args:{tipo:`educativo`,title:`Veja o que você pode fazer aqui`,description:void 0,children:[[`Crie o primeiro registro`,`Informe os dados básicos para começar.`],[`Acompanhe o andamento`,`Veja o status de cada etapa em um só lugar.`],[`Transforme em resultado`,`Gere o próximo passo a partir do registro.`]].map(([e,t])=>(0,D.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--shape-spacing-x1-8px)`,padding:`var(--shape-spacing-x2-16px)`,background:`var(--color-background-feedback-neutral-subtle)`,borderRadius:`var(--shape-border-radius-x2-16px)`},children:[(0,D.jsx)(`strong`,{children:e}),(0,D.jsx)(`span`,{children:t}),(0,D.jsx)(A,{label:`Saber mais`})]},e))}},R=[`Vazio`,`SemResultado`,`Erro`,`SemPermissao`,`Sucesso`,`PrimeiroUso`,`Educativo`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    actions: <>
        <Primaria label="Criar registro" />
        <Secundaria label="Importar" />
      </>
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    tipo: 'sem-resultado',
    title: 'Nenhum resultado encontrado',
    description: 'Não achamos registros com esses filtros. Tente outros termos.',
    actions: <Secundaria label="Limpar filtros" />
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    tipo: 'erro',
    title: 'Não foi possível carregar',
    description: 'Houve um problema ao buscar as informações. Tente novamente.',
    actions: <Primaria label="Tentar novamente" />
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    tipo: 'sem-permissao',
    title: 'Você não tem acesso a esta página',
    description: 'Peça a quem administra sua conta para liberar o acesso.',
    actions: <>
        <Primaria label="Voltar ao início" />
        <Secundaria label="Falar com o administrador" />
      </>
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    tipo: 'sucesso',
    title: 'Tudo certo',
    description: 'A operação foi concluída com sucesso.',
    actions: <>
        <Primaria label="Ver registro" />
        <Secundaria label="Criar outro" />
      </>
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    tipo: 'primeiro-uso',
    eyebrow: 'Primeiros passos',
    title: 'Comece por aqui',
    description: 'Explique em uma ou duas frases o que esta área faz e qual é o primeiro passo.',
    media: <div role="img" aria-label="Imagem de exemplo" style={{
      width: '12rem',
      height: '9rem',
      background: 'linear-gradient(135deg, var(--color-background-feedback-brand-subtle), var(--color-background-feedback-informative-subtle))'
    }} />,
    actions: <Primaria label="Começar" />
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    tipo: 'educativo',
    title: 'Veja o que você pode fazer aqui',
    description: undefined,
    children: [['Crie o primeiro registro', 'Informe os dados básicos para começar.'], ['Acompanhe o andamento', 'Veja o status de cada etapa em um só lugar.'], ['Transforme em resultado', 'Gere o próximo passo a partir do registro.']].map(([titulo, texto]) => <div key={titulo} style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--shape-spacing-x1-8px)',
      padding: 'var(--shape-spacing-x2-16px)',
      background: 'var(--color-background-feedback-neutral-subtle)',
      borderRadius: 'var(--shape-border-radius-x2-16px)'
    }}>
        <strong>{titulo}</strong>
        <span>{texto}</span>
        <Secundaria label="Saber mais" />
      </div>)
  }
}`,...L.parameters?.docs?.source}}}}));z();export{L as Educativo,N as Erro,I as PrimeiroUso,P as SemPermissao,M as SemResultado,F as Sucesso,j as Vazio,R as __namedExportsOrder,O as default,z as n,E as t};