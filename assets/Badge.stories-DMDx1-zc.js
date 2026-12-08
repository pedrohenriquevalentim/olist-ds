import{a as e,i as t}from"./preload-helper-CxWOkEOm.js";import{lt as n}from"./iframe-DFjfHogP.js";import{t as r}from"./jsx-runtime-CvrI17ha.js";import{r as i,t as a}from"./Icon-CVAa5Ds2.js";import{n as o,t as s}from"./Badge-BpwqZ5yI.js";var c=e({ComIconePersonalizado:()=>v,Playground:()=>h,Status:()=>_,Tags:()=>g,__namedExportsOrder:()=>y,default:()=>m}),l,u,d,f,p,m,h,g,_,v,y,b=t((()=>{n(),o(),i(),l=r(),u={"Padrão do intent":void 0,globe:(0,l.jsx)(a,{name:`globe`,size:16,color:`currentColor`}),informative:(0,l.jsx)(a,{name:`informative-circle`,size:16,color:`currentColor`}),check:(0,l.jsx)(a,{name:`check`,size:16,color:`currentColor`}),alert:(0,l.jsx)(a,{name:`alert-circle`,size:16,color:`currentColor`})},d=[`brand`,`accent`,`informative`,`neutral`],f=[`success`,`error`,`warning`,`brand`,`informative`,`neutral`],p={display:`flex`,flexWrap:`wrap`,gap:`0.75rem`},m={title:`Components/Display & Feedback/Badge`,component:s,parameters:{layout:`centered`},argTypes:{type:{control:`select`,options:[`tag`,`status`],description:"Tipo: `tag` (fundo sólido, categoria) ou `status` (fundo suave, situação)."},intent:{control:`select`,options:[`brand`,`accent`,`informative`,`neutral`,`success`,`error`,`warning`],description:"Intenção. `tag`: brand, accent, informative, neutral. `status`: success, error, warning, brand, informative, neutral. Combinações inválidas não compilam."},children:{control:`text`,description:`Texto do badge (obrigatório).`},icon:{control:{type:`select`},options:Object.keys(u),mapping:u,description:"Ícone personalizado. Se omitido, usa o ícone padrão do intent. Deve usar `currentColor`."}},args:{type:`tag`,intent:`brand`,children:`Texto do badge`}},h={},g={render:()=>(0,l.jsx)(`div`,{style:p,children:d.map(e=>(0,l.jsx)(s,{type:`tag`,intent:e,children:e},e))})},_={render:()=>(0,l.jsx)(`div`,{style:p,children:f.map(e=>(0,l.jsx)(s,{type:`status`,intent:e,children:e},e))})},v={name:`Com ícone personalizado`,args:{type:`status`,intent:`success`,children:`Pedido aprovado`,icon:u.check}},y=[`Playground`,`Tags`,`Status`,`ComIconePersonalizado`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <div style={row}>
      {tagIntents.map(intent => <Badge key={intent} type="tag" intent={intent}>
          {intent}
        </Badge>)}
    </div>
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <div style={row}>
      {statusIntents.map(intent => <Badge key={intent} type="status" intent={intent}>
          {intent}
        </Badge>)}
    </div>
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Com ícone personalizado',
  args: {
    type: 'status',
    intent: 'success',
    children: 'Pedido aprovado',
    icon: iconOptions['check']
  }
}`,...v.parameters?.docs?.source}}}}));b();export{v as ComIconePersonalizado,h as Playground,_ as Status,g as Tags,y as __namedExportsOrder,m as default,b as n,c as t};