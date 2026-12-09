import{a as e,i as t,s as n}from"./preload-helper-CxWOkEOm.js";import{lt as r}from"./iframe-B4ssgMOS.js";import{t as i}from"./jsx-runtime-CvrI17ha.js";var a,o,s,c,l,u,d=t((()=>{a=`_avatar_1xbjq_7`,o=`_circle_1xbjq_16`,s=`_image_1xbjq_28`,c=`_initials_1xbjq_35`,l=`_name_1xbjq_44`,u={avatar:a,circle:o,image:s,initials:c,name:l}})),f,p,m,h,g=t((()=>{f=n(r(),1),d(),p=i(),m=e=>{let t=e.trim().split(/\s+/).filter(Boolean);return t.length===0?``:`${t[0].charAt(0)}${t.length>1?t[t.length-1].charAt(0):``}`.toUpperCase()},h=({name:e,src:t,initials:n,showName:r=!1,className:i,...a})=>{let[o,s]=(0,f.useState)(void 0),c=!!t&&t!==o,l=n??m(e),d=[u.avatar,i].filter(Boolean).join(` `),h=!c&&!r?{role:`img`,"aria-label":e}:{};return(0,p.jsxs)(`span`,{className:d,...a,children:[(0,p.jsx)(`span`,{className:u.circle,...h,children:c?(0,p.jsx)(`img`,{className:u.image,src:t,alt:r?``:e,onError:()=>s(t)}):(0,p.jsx)(`span`,{className:u.initials,"aria-hidden":`true`,children:l})}),r&&(0,p.jsx)(`span`,{className:u.name,children:e})]})},h.__docgenInfo={description:``,methods:[],displayName:`Avatar`,props:{name:{required:!0,tsType:{name:`string`},description:`Nome da pessoa ou conta. Gera as iniciais e o texto alternativo da imagem.`},src:{required:!1,tsType:{name:`string`},description:`URL da imagem. Sem ela (ou se falhar ao carregar), exibe as iniciais.`},initials:{required:!1,tsType:{name:`string`},description:"Substitui as iniciais calculadas a partir de `name`."},showName:{required:!1,tsType:{name:`boolean`},description:`Exibe o nome ao lado do círculo.`,defaultValue:{value:`false`,computed:!1}}}}})),_=e({ComImagem:()=>S,ComIniciais:()=>C,ComNome:()=>w,ListaDePessoas:()=>T,Playground:()=>x,__namedExportsOrder:()=>E,default:()=>b}),v,y,b,x,S,C,w,T,E,D=t((()=>{r(),g(),v=i(),y=`data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%3E%3Crect%20width%3D%2232%22%20height%3D%2232%22%20fill%3D%22%23c9d6f7%22%2F%3E%3Ccircle%20cx%3D%2216%22%20cy%3D%2213%22%20r%3D%226%22%20fill%3D%22%235b6f9e%22%2F%3E%3Cpath%20d%3D%22M4%2032c0-7%205-11%2012-11s12%204%2012%2011z%22%20fill%3D%22%235b6f9e%22%2F%3E%3C%2Fsvg%3E`,b={title:`Components/Data Display/Avatar`,component:h,parameters:{layout:`centered`},argTypes:{name:{control:`text`,description:`Nome da pessoa ou conta (obrigatório). Gera as iniciais e o texto alternativo da imagem.`},src:{control:`text`,description:`URL da imagem. Sem ela, ou se falhar ao carregar, exibe as iniciais.`},initials:{control:`text`,description:"Substitui as iniciais calculadas a partir de `name`."},showName:{control:`boolean`,description:"Exibe o nome ao lado do círculo. Com imagem, o `alt` fica vazio.",table:{defaultValue:{summary:`false`}}}},args:{name:`Maria Silva`,showName:!1}},x={},S={name:`Com imagem`,args:{src:y}},C={name:`Com iniciais`,args:{name:`João Pedro Souza`}},w={name:`Com nome`,args:{showName:!0,src:y}},T={name:`Lista de pessoas`,render:()=>(0,v.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`1rem`},children:[(0,v.jsx)(h,{name:`Maria Silva`,src:y,showName:!0}),(0,v.jsx)(h,{name:`João Pedro Souza`,showName:!0}),(0,v.jsx)(h,{name:`Ana`,showName:!0})]})},E=[`Playground`,`ComImagem`,`ComIniciais`,`ComNome`,`ListaDePessoas`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Com imagem',
  args: {
    src: imagemMock
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Com iniciais',
  args: {
    name: 'João Pedro Souza'
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Com nome',
  args: {
    showName: true,
    src: imagemMock
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Lista de pessoas',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  }}>
      <Avatar name="Maria Silva" src={imagemMock} showName />
      <Avatar name="João Pedro Souza" showName />
      <Avatar name="Ana" showName />
    </div>
}`,...T.parameters?.docs?.source}}}}));D();export{S as ComImagem,C as ComIniciais,w as ComNome,T as ListaDePessoas,x as Playground,E as __namedExportsOrder,b as default,D as n,_ as t};