import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { Toggle } from './Toggle';

const meta: Meta<typeof Toggle> = {
  title: 'Components/Forms/Toggle',
  component: Toggle,
  parameters: { layout: 'centered' },
  argTypes: {
    label: {
      control: 'text',
      description: 'Texto exibido ao lado do controle. Sem label, informe `aria-label`.',
    },
    checked: {
      control: 'boolean',
      description: 'Define se o toggle está ligado (modo controlado).',
    },
    defaultChecked: {
      control: 'boolean',
      description: 'Estado inicial no modo não controlado.',
    },
    disabled: {
      control: 'boolean',
      description: 'Desabilita o toggle, bloqueando interações.',
      table: { defaultValue: { summary: 'false' } },
    },
    onChange: {
      action: 'alterado',
      description: 'Callback disparado ao ligar ou desligar.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Toggle>;

export const Playground: Story = {
  args: { label: 'Receber notificações', disabled: false },
  render: (args) => {
    const [checked, setChecked] = useState(false);
    return <Toggle {...args} checked={checked} onChange={(e) => setChecked(e.target.checked)} />;
  },
};

export const Estados: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Toggle aria-label="Desligado" />
      <Toggle aria-label="Ligado" defaultChecked />
      <Toggle aria-label="Desabilitado desligado" disabled />
      <Toggle aria-label="Desabilitado ligado" disabled defaultChecked />
    </div>
  ),
};

export const ComLabel: Story = {
  name: 'Com label',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Toggle label="Notificações por e-mail" defaultChecked />
      <Toggle label="Modo escuro" />
    </div>
  ),
};

export const Desabilitado: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Toggle label="Recurso indisponível" disabled />
      <Toggle label="Recurso fixo ativado" disabled defaultChecked />
    </div>
  ),
};
