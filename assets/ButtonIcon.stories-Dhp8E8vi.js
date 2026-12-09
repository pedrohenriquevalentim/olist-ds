import{i as e}from"./preload-helper-CxWOkEOm.js";import{lt as t}from"./iframe-B4ssgMOS.js";import{t as n}from"./jsx-runtime-CvrI17ha.js";import{n as r,t as i}from"./ButtonIcon-Dyy_xVEJ.js";import{r as a,t as o}from"./Icon-DqUQE6IT.js";var s,c,l,u,d,f,p,m,h;e((()=>{t(),r(),a(),s=n(),c={add:(0,s.jsx)(o,{name:`add`,size:16,color:`currentColor`}),cancel:(0,s.jsx)(o,{name:`cancel`,size:16,color:`currentColor`}),"arrow-right":(0,s.jsx)(o,{name:`arrow-right`,size:16,color:`currentColor`}),"arrow-down":(0,s.jsx)(o,{name:`arrow-down`,size:16,color:`currentColor`})},l={title:`Components/Actions/ButtonIcon`,component:i,parameters:{layout:`centered`},argTypes:{variant:{control:`select`,options:[`primary`,`secondary`,`tertiary`],description:`Define a hierarquia visual do botão.`,table:{defaultValue:{summary:`primary`}}},intent:{control:`select`,options:[`default`,`danger`],description:"Define o significado da ação. Use `danger` para ações destrutivas (excluir, remover).",table:{defaultValue:{summary:`default`}}},size:{control:`select`,options:[`big`,`medium`,`small`],description:`Define o tamanho do botão: big 40px, medium 36px, small 32px.`,table:{defaultValue:{summary:`big`}}},"aria-label":{control:`text`,description:`Obrigatório. Nome acessível do botão, já que não há texto visível.`},icon:{control:{type:`select`},options:Object.keys(c),mapping:c,description:"Ícone exibido no centro do botão. Deve ser um SVG com `currentColor`."},disabled:{control:`boolean`,description:`Desabilita o botão impedindo interações.`,table:{defaultValue:{summary:`false`}}},onClick:{action:`clicado`,description:`Callback disparado ao clicar no botão.`}}},u={args:{variant:`primary`,icon:(0,s.jsx)(o,{name:`add`,size:16,color:`currentColor`}),"aria-label":`Adicionar`}},d={render:()=>(0,s.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`24px`,fontFamily:`"Plus Jakarta Sans", sans-serif`},children:[`primary`,`secondary`,`tertiary`].map(e=>(0,s.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`12px`},children:[(0,s.jsx)(`span`,{style:{fontSize:`12px`,color:`#8f8d85`,width:`72px`},children:e}),(0,s.jsx)(i,{variant:e,icon:(0,s.jsx)(o,{name:`add`,size:16,color:`currentColor`}),"aria-label":`Adicionar`}),(0,s.jsx)(i,{variant:e,icon:(0,s.jsx)(o,{name:`add`,size:16,color:`currentColor`}),"aria-label":`Adicionar (desabilitado)`,disabled:!0})]},e))}),parameters:{layout:`padded`,docs:{description:{story:`Todas as variantes (primary, secondary, tertiary) nos estados habilitado e desabilitado.`}}}},f={render:()=>(0,s.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`24px`,fontFamily:`"Plus Jakarta Sans", sans-serif`},children:[`primary`,`secondary`,`tertiary`].map(e=>(0,s.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`12px`},children:[(0,s.jsx)(`span`,{style:{fontSize:`12px`,color:`#8f8d85`,width:`72px`},children:e}),(0,s.jsx)(i,{variant:e,intent:`danger`,icon:(0,s.jsx)(o,{name:`cancel`,size:16,color:`currentColor`}),"aria-label":`Excluir`}),(0,s.jsx)(i,{variant:e,intent:`danger`,icon:(0,s.jsx)(o,{name:`cancel`,size:16,color:`currentColor`}),"aria-label":`Excluir (desabilitado)`,disabled:!0})]},e))}),parameters:{layout:`padded`,docs:{description:{story:"Intent `danger` para ações destrutivas por ícone, em cada variante, nos estados habilitado e desabilitado."}}}},p={render:()=>(0,s.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`12px`},children:[`big`,`medium`,`small`].map(e=>(0,s.jsx)(i,{size:e,icon:(0,s.jsx)(o,{name:`add`,size:e===`small`?12:16,color:`currentColor`}),"aria-label":`Adicionar (${e})`},e))}),parameters:{layout:`padded`,docs:{description:{story:`Tamanhos disponíveis: big 40px, medium 36px e small 32px.`}}}},m={name:`Ícones`,render:()=>(0,s.jsx)(`div`,{style:{display:`flex`,gap:`12px`,flexWrap:`wrap`,padding:`16px`},children:Object.entries(c).map(([e,t])=>(0,s.jsx)(i,{variant:`tertiary`,icon:t,"aria-label":e},e))}),parameters:{layout:`padded`,docs:{description:{story:`Exemplos de ícones disponíveis usados com a variante tertiary.`}}}},h=[`Playground`,`Variantes`,`Intent`,`Tamanhos`,`Icones`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'primary',
    icon: <Icon name="add" size={16} color="currentColor" />,
    'aria-label': 'Adicionar'
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    fontFamily: '"Plus Jakarta Sans", sans-serif'
  }}>
      {(['primary', 'secondary', 'tertiary'] as const).map(variant => <div key={variant} style={{
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    }}>
          <span style={{
        fontSize: '12px',
        color: '#8f8d85',
        width: '72px'
      }}>{variant}</span>
          <ButtonIcon variant={variant} icon={<Icon name="add" size={16} color="currentColor" />} aria-label="Adicionar" />
          <ButtonIcon variant={variant} icon={<Icon name="add" size={16} color="currentColor" />} aria-label="Adicionar (desabilitado)" disabled />
        </div>)}
    </div>,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Todas as variantes (primary, secondary, tertiary) nos estados habilitado e desabilitado.'
      }
    }
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    fontFamily: '"Plus Jakarta Sans", sans-serif'
  }}>
      {(['primary', 'secondary', 'tertiary'] as const).map(variant => <div key={variant} style={{
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    }}>
          <span style={{
        fontSize: '12px',
        color: '#8f8d85',
        width: '72px'
      }}>{variant}</span>
          <ButtonIcon variant={variant} intent="danger" icon={<Icon name="cancel" size={16} color="currentColor" />} aria-label="Excluir" />
          <ButtonIcon variant={variant} intent="danger" icon={<Icon name="cancel" size={16} color="currentColor" />} aria-label="Excluir (desabilitado)" disabled />
        </div>)}
    </div>,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Intent \`danger\` para ações destrutivas por ícone, em cada variante, nos estados habilitado e desabilitado.'
      }
    }
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  }}>
      {(['big', 'medium', 'small'] as const).map(size => <ButtonIcon key={size} size={size} icon={<Icon name="add" size={size === 'small' ? 12 : 16} color="currentColor" />} aria-label={\`Adicionar (\${size})\`} />)}
    </div>,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Tamanhos disponíveis: big 40px, medium 36px e small 32px.'
      }
    }
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Ícones',
  render: () => <div style={{
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
    padding: '16px'
  }}>
      {Object.entries(iconOptions).map(([name, icon]) => <ButtonIcon key={name} variant="tertiary" icon={icon} aria-label={name} />)}
    </div>,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Exemplos de ícones disponíveis usados com a variante tertiary.'
      }
    }
  }
}`,...m.parameters?.docs?.source}}}}))();export{m as Icones,f as Intent,u as Playground,p as Tamanhos,d as Variantes,h as __namedExportsOrder,l as default};