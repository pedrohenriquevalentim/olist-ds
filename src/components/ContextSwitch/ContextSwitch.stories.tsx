import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { ContextSwitch } from './ContextSwitch';
import type { ContextSwitchOption, ContextSwitchProps } from './ContextSwitch';
import { Icon } from '../Icon';

/* ============================
   Mocks
   ============================ */

const opcoes: ContextSwitchOption[] = [
  { value: 'matriz', label: 'Loja Matriz' },
  { value: 'filial', label: 'Loja Filial Centro' },
  { value: 'outlet', label: 'Loja Outlet' },
];

const opcoesComDescricao: ContextSwitchOption[] = [
  { value: 'matriz', label: 'Loja Matriz', description: '00.000.000/0001-00' },
  { value: 'filial', label: 'Loja Filial Centro', description: '00.000.000/0002-00' },
  { value: 'outlet', label: 'Loja Outlet', description: '00.000.000/0003-00' },
  { value: 'homologacao', label: 'Ambiente de homologação', description: 'Somente testes' },
];

const iconOptions: Record<string, React.ReactNode> = {
  'Nenhum': undefined,
  'check': <Icon name="check" size={16} color="currentColor" />,
};

const chevronOptions: Record<string, React.ReactNode> = {
  'Padrão': undefined,
  'chevron-down': <Icon name="chevron-down" size={16} color="currentColor" />,
};

/* ============================
   Meta
   ============================ */

const meta: Meta<typeof ContextSwitch> = {
  title: 'Components/Navigation/ContextSwitch',
  component: ContextSwitch,
  parameters: { layout: 'centered' },
  decorators: [
    (Story) => (
      <div style={{ width: '19rem', minHeight: '16rem' }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    options: {
      control: false,
      description: 'Contextos disponíveis: `{ value, label, description?, icon? }`.',
    },
    value: { control: false, description: 'Valor do contexto atual (controlado).' },
    onChange: { action: 'onChange', description: 'Disparado ao escolher outro contexto.' },
    placeholder: {
      control: 'text',
      description: 'Texto exibido quando nenhum contexto está selecionado.',
      table: { defaultValue: { summary: 'Selecionar contexto' } },
    },
    disabled: {
      control: 'boolean',
      description: 'Desabilita o gatilho.',
      table: { defaultValue: { summary: 'false' } },
    },
    'aria-label': {
      control: 'text',
      description: 'Rótulo acessível. Padrão: "Contexto: <nome atual>".',
    },
    leadingIcon: {
      control: { type: 'select' },
      options: Object.keys(iconOptions),
      mapping: iconOptions,
      description: 'Ícone à esquerda do nome. Deve usar `currentColor`.',
    },
    chevronIcon: {
      control: { type: 'select' },
      options: Object.keys(chevronOptions),
      mapping: chevronOptions,
      description: 'Ícone de seta. Deve usar `currentColor`. Usa o Icon interno por padrão.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof ContextSwitch>;

/* ============================
   Wrapper controlado
   ============================ */

const Controlado = ({ initial = '', ...args }: ContextSwitchProps & { initial?: string }) => {
  const [value, setValue] = useState(initial);
  return (
    <ContextSwitch
      {...args}
      value={value}
      onChange={(v) => {
        setValue(v);
        args.onChange?.(v);
      }}
    />
  );
};

/* ============================
   Stories
   ============================ */

export const Padrao: Story = {
  render: (args) => <Controlado {...args} />,
  args: { options: opcoes, placeholder: 'Selecionar contexto' },
};

export const Preenchido: Story = {
  render: (args) => <Controlado {...args} initial="matriz" />,
  args: { options: opcoes },
};

export const ComDescricao: Story = {
  name: 'Com descrição',
  render: (args) => <Controlado {...args} initial="matriz" />,
  args: { options: opcoesComDescricao },
  parameters: {
    docs: {
      description: {
        story: 'A descrição aparece só na lista aberta; o gatilho mostra apenas o nome.',
      },
    },
  },
};

export const Desabilitado: Story = {
  render: (args) => <Controlado {...args} initial="matriz" />,
  args: { options: opcoes, disabled: true },
};

export const Aberto: Story = {
  render: (args) => <Controlado {...args} initial="filial" />,
  args: { options: opcoesComDescricao },
  play: async ({ canvasElement }) => {
    canvasElement.querySelector<HTMLButtonElement>('button[role="combobox"]')?.click();
  },
};
