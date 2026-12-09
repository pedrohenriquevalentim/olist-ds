import{a as e,i as t,s as n}from"./preload-helper-CxWOkEOm.js";import{lt as r}from"./iframe-B4ssgMOS.js";import{t as i}from"./jsx-runtime-CvrI17ha.js";import{i as a,n as o,r as s,t as c}from"./InputDate-BEji_524.js";var l=t((()=>{o()})),u=e({ComDataSelecionada:()=>g,ComEventosELegenda:()=>b,ComLimites:()=>C,DatasBloqueadas:()=>T,Desabilitado:()=>S,DiasDaSemanaInicial:()=>y,Flutuante:()=>x,NoInputDate:()=>D,Playground:()=>h,SemFinsDeSemana:()=>w,SemanaComecaNaSegunda:()=>v,VisaoDeMeses:()=>_,__namedExportsOrder:()=>O,default:()=>p}),d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k=t((()=>{d=n(r(),1),a(),l(),f=i(),p={title:`Components/Forms/Calendar`,component:s,parameters:{docs:{description:{component:"Grade mensal para escolher um dia, com navegação entre meses, visão de meses e destaque do dia selecionado. Usa `Date` nativo e locale pt-BR; pode ser usado sozinho ou dentro do popover do InputDate."}}},argTypes:{value:{control:!1,description:`Data selecionada (controlado)`},defaultValue:{control:!1,description:`Data inicial (não controlado)`},month:{control:!1,description:`Mês exibido (controlado)`},defaultMonth:{control:!1,description:`Mês inicial (não controlado)`},minDate:{control:!1,description:`Menor data selecionável`},maxDate:{control:!1,description:`Maior data selecionável`},disabledDates:{control:!1,description:`Lista de datas ou função que bloqueia dias`},view:{control:`inline-radio`,options:[`day`,`month`],description:`Visão exibida (controlado)`},defaultView:{control:`inline-radio`,options:[`day`,`month`],description:`Visão inicial`},weekStartsOn:{control:`inline-radio`,options:[0,1],description:`Primeiro dia da semana: 0 = domingo, 1 = segunda-feira`},weekdayFormat:{control:`inline-radio`,options:[`short`,`initial`],description:`Dias da semana abreviados (DOM) ou só a inicial (D)`},events:{control:!1,description:`Datas com evento: ganham um ponto sob o número`},legend:{control:`text`,description:`Legenda do ponto de evento (ex.: Feriado nacional)`},context:{control:`inline-radio`,options:[`inline`,`popover`],description:`Inline na página ou flutuante (popover) com sombra de elevação`},disabled:{control:`boolean`,description:`Desabilita o calendário inteiro`},onChange:{action:`onChange`,description:`Recebe a Date escolhida`},onMonthChange:{action:`onMonthChange`,description:`Recebe o primeiro dia do novo mês`},onViewChange:{action:`onViewChange`,description:`Alternância entre dias e meses`}},args:{defaultMonth:new Date(2026,2,1),defaultView:`day`}},m=e=>{let[t,n]=(0,d.useState)(null);return(0,f.jsx)(s,{...e,value:t,onChange:t=>{n(t),e.onChange?.(t)}})},h={render:e=>(0,f.jsx)(m,{...e})},g={args:{defaultValue:new Date(2026,2,15)}},_={args:{defaultView:`month`,defaultValue:new Date(2026,2,15)}},v={args:{weekStartsOn:1,defaultValue:new Date(2026,2,15)}},y={args:{weekdayFormat:`initial`}},b={args:{events:[new Date(2026,2,12),new Date(2026,2,25)],legend:`Feriado nacional`},parameters:{docs:{description:{story:"Dias em `events` recebem um ponto; `legend` explica o ponto abaixo da grade."}}}},x={args:{context:`popover`,defaultValue:new Date(2026,2,15)},decorators:[e=>(0,f.jsx)(`div`,{style:{padding:`2rem`},children:(0,f.jsx)(e,{})})],parameters:{docs:{description:{story:"Variante `popover`: mesmo container, com a sombra de elevação do Figma."}}}},S={args:{disabled:!0,legend:`Feriado nacional`,events:[new Date(2026,2,12)]}},C={args:{minDate:new Date(2026,2,10),maxDate:new Date(2026,2,25)},parameters:{docs:{description:{story:"Dias fora de `minDate` e `maxDate` ficam desabilitados e não recebem foco."}}}},w={args:{disabledDates:e=>e.getDay()===0||e.getDay()===6},parameters:{docs:{description:{story:"`disabledDates` aceita uma função para bloquear regras como fins de semana."}}}},T={args:{disabledDates:[new Date(2026,2,5),new Date(2026,2,12),new Date(2026,2,19)]}},E=()=>{let[e,t]=(0,d.useState)(``),[n,r]=(0,d.useState)(null),i=e=>`${String(e.getDate()).padStart(2,`0`)}/${String(e.getMonth()+1).padStart(2,`0`)}/${e.getFullYear()}`;return(0,f.jsx)(`div`,{style:{width:`20rem`,minHeight:`26rem`},children:(0,f.jsx)(c,{label:`Vencimento`,value:e,onChange:(e,n)=>{t(e),n&&r(n)},calendar:(0,f.jsx)(s,{value:n,month:n??void 0,onChange:e=>{r(e),t(i(e))}})})})},D={render:()=>(0,f.jsx)(E,{}),parameters:{docs:{description:{story:"Calendar no slot `calendar` do InputDate: escolher um dia preenche o campo."}}}},O=[`Playground`,`ComDataSelecionada`,`VisaoDeMeses`,`SemanaComecaNaSegunda`,`DiasDaSemanaInicial`,`ComEventosELegenda`,`Flutuante`,`Desabilitado`,`ComLimites`,`SemFinsDeSemana`,`DatasBloqueadas`,`NoInputDate`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: args => <PlaygroundRender {...args} />
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: new Date(2026, 2, 15)
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    defaultView: 'month',
    defaultValue: new Date(2026, 2, 15)
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    weekStartsOn: 1,
    defaultValue: new Date(2026, 2, 15)
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    weekdayFormat: 'initial'
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    events: [new Date(2026, 2, 12), new Date(2026, 2, 25)],
    legend: 'Feriado nacional'
  },
  parameters: {
    docs: {
      description: {
        story: 'Dias em \`events\` recebem um ponto; \`legend\` explica o ponto abaixo da grade.'
      }
    }
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    context: 'popover',
    defaultValue: new Date(2026, 2, 15)
  },
  decorators: [Story => <div style={{
    padding: '2rem'
  }}>
        <Story />
      </div>],
  parameters: {
    docs: {
      description: {
        story: 'Variante \`popover\`: mesmo container, com a sombra de elevação do Figma.'
      }
    }
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    legend: 'Feriado nacional',
    events: [new Date(2026, 2, 12)]
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    minDate: new Date(2026, 2, 10),
    maxDate: new Date(2026, 2, 25)
  },
  parameters: {
    docs: {
      description: {
        story: 'Dias fora de \`minDate\` e \`maxDate\` ficam desabilitados e não recebem foco.'
      }
    }
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    disabledDates: (date: Date) => date.getDay() === 0 || date.getDay() === 6
  },
  parameters: {
    docs: {
      description: {
        story: '\`disabledDates\` aceita uma função para bloquear regras como fins de semana.'
      }
    }
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    disabledDates: [new Date(2026, 2, 5), new Date(2026, 2, 12), new Date(2026, 2, 19)]
  }
}`,...T.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => <ComInputDateRender />,
  parameters: {
    docs: {
      description: {
        story: 'Calendar no slot \`calendar\` do InputDate: escolher um dia preenche o campo.'
      }
    }
  }
}`,...D.parameters?.docs?.source}}}}));k();export{g as ComDataSelecionada,b as ComEventosELegenda,C as ComLimites,T as DatasBloqueadas,S as Desabilitado,y as DiasDaSemanaInicial,x as Flutuante,D as NoInputDate,h as Playground,w as SemFinsDeSemana,v as SemanaComecaNaSegunda,_ as VisaoDeMeses,O as __namedExportsOrder,p as default,k as n,u as t};