import{a as e,i as t}from"./preload-helper-CxWOkEOm.js";import{lt as n}from"./iframe-B4ssgMOS.js";import{t as r}from"./jsx-runtime-CvrI17ha.js";import{r as i,t as a}from"./Icon-DqUQE6IT.js";import{n as o,t as s}from"./Link-CIdG1MFY.js";var c=e({ComIcones:()=>_,Danger:()=>h,Desabilitado:()=>g,Descricao:()=>m,Padrao:()=>p,Playground:()=>f,Variantes:()=>v,__namedExportsOrder:()=>y,default:()=>d}),l,u,d,f,p,m,h,g,_,v,y,b=t((()=>{n(),o(),i(),l=r(),u={Nenhum:void 0,add:(0,l.jsx)(a,{name:`add`,size:16,color:`currentColor`}),"arrow-right":(0,l.jsx)(a,{name:`arrow-right`,size:16,color:`currentColor`}),"arrow-down":(0,l.jsx)(a,{name:`arrow-down`,size:16,color:`currentColor`})},d={title:`Components/Actions/Link`,component:s,parameters:{layout:`centered`},argTypes:{variant:{control:`select`,options:[`paragraph`,`description`],description:`Define o tamanho do texto: paragraph (16/24) ou description (14/24).`,table:{defaultValue:{summary:`paragraph`}}},intent:{control:`select`,options:[`default`,`danger`],description:"Intenção do link. Use `danger` para navegação perigosa ou irreversível.",table:{defaultValue:{summary:`default`}}},disabled:{control:`boolean`,description:"Desabilita o link: aplica `aria-disabled`, remove o `href` e tira do foco.",table:{defaultValue:{summary:`false`}}},href:{control:`text`,description:`Destino da navegação.`},children:{control:`text`,description:`Texto do link.`},leadIcon:{control:{type:`select`},options:Object.keys(u),mapping:u,description:"Ícone exibido antes do texto. Deve ser um SVG com `currentColor`."},actionIcon:{control:{type:`select`},options:Object.keys(u),mapping:u,description:"Ícone exibido depois do texto. Deve ser um SVG com `currentColor`."}},args:{href:`#`,children:`Link de exemplo`,variant:`paragraph`,intent:`default`,disabled:!1}},f={},p={name:`Padrão`,args:{variant:`paragraph`,children:`Acessar central de ajuda`}},m={name:`Descrição`,args:{variant:`description`,children:`Ver termos de uso`}},h={args:{intent:`danger`,children:`Encerrar minha conta`}},g={args:{disabled:!0,children:`Link indisponível`}},_={name:`Com ícones`,args:{children:`Continuar`,leadIcon:u.add,actionIcon:u[`arrow-right`]}},v={render:()=>(0,l.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`1rem`},children:[(0,l.jsx)(s,{href:`#`,variant:`paragraph`,children:`Parágrafo`}),(0,l.jsx)(s,{href:`#`,variant:`description`,children:`Descrição`}),(0,l.jsx)(s,{href:`#`,intent:`danger`,children:`Danger`}),(0,l.jsx)(s,{href:`#`,disabled:!0,children:`Desabilitado`})]})},y=[`Playground`,`Padrao`,`Descricao`,`Danger`,`Desabilitado`,`ComIcones`,`Variantes`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Padrão',
  args: {
    variant: 'paragraph',
    children: 'Acessar central de ajuda'
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Descrição',
  args: {
    variant: 'description',
    children: 'Ver termos de uso'
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    intent: 'danger',
    children: 'Encerrar minha conta'
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    children: 'Link indisponível'
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Com ícones',
  args: {
    children: 'Continuar',
    leadIcon: iconOptions['add'],
    actionIcon: iconOptions['arrow-right']
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  }}>
      <Link href="#" variant="paragraph">Parágrafo</Link>
      <Link href="#" variant="description">Descrição</Link>
      <Link href="#" intent="danger">Danger</Link>
      <Link href="#" disabled>Desabilitado</Link>
    </div>
}`,...v.parameters?.docs?.source}}}}));b();export{_ as ComIcones,h as Danger,g as Desabilitado,m as Descricao,p as Padrao,f as Playground,v as Variantes,y as __namedExportsOrder,d as default,b as n,c as t};