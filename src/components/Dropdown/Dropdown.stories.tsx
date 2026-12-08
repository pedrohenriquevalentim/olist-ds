import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { Dropdown } from './Dropdown';
import type { DropdownOption, DropdownProps } from './Dropdown';
import { Icon } from '../Icon';

/* ============================
   Mocks
   ============================ */

const opcoesOrdenacao: DropdownOption[] = [
  { value: 'recentes', label: 'Mais recentes' },
  { value: 'antigos', label: 'Mais antigos' },
  { value: 'maior-valor', label: 'Maior valor' },
  { value: 'menor-valor', label: 'Menor valor' },
  { value: 'nome-az', label: 'Nome (A-Z)' },
  { value: 'nome-za', label: 'Nome (Z-A)' },
  { value: 'indisponivel', label: 'Por relevância (indisponível)', disabled: true },
  { value: 'cliente', label: 'Cliente' },
];

const opcoesStatus: DropdownOption[] = [
  { value: 'pendente', label: 'Pendente' },
  { value: 'aprovado', label: 'Aprovado' },
  { value: 'enviado', label: 'Enviado' },
  { value: 'entregue', label: 'Entregue' },
  { value: 'cancelado', label: 'Cancelado' },
  { value: 'devolvido', label: 'Devolvido', disabled: true },
];

const iconOptions: Record<string, React.ReactNode> = {
  'Padrão': undefined,
  'chevron-down': <Icon name="chevron-down" size={16} color="currentColor" />,
  'check': <Icon name="check" size={16} color="currentColor" />,
};

/* ============================
   Meta
   ============================ */

const meta: Meta<typeof Dropdown> = {
  title: 'Components/Forms/Dropdown',
  component: Dropdown,
  parameters: { layout: 'centered' },
  decorators: [
    (Story) => (
      <div style={{ minHeight: '20rem', minWidth: '18rem' }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    variant: {
      control: 'select',
      options: ['single', 'multi'],
      description: 'Define seleção única (`string`) ou múltipla (`string[]`, com Checkbox em cada item).',
      table: { defaultValue: { summary: 'single' } },
    },
    'aria-label': {
      control: 'text',
      description: 'Rótulo acessível obrigatório — o gatilho não tem label visível.',
    },
    placeholder: {
      control: 'text',
      description: 'Texto exibido quando nada está selecionado.',
      table: { defaultValue: { summary: 'Selecionar' } },
    },
    disabled: {
      control: 'boolean',
      description: 'Desabilita o gatilho.',
      table: { defaultValue: { summary: 'false' } },
    },
    chevronIcon: {
      control: { type: 'select' },
      options: Object.keys(iconOptions),
      mapping: iconOptions,
      description: 'Ícone de seta do gatilho. Deve usar `currentColor`. Usa o Icon interno por padrão.',
    },
    checkIcon: {
      control: { type: 'select' },
      options: Object.keys(iconOptions),
      mapping: iconOptions,
      description: 'Ícone do item selecionado (variante single).',
    },
    options: {
      control: false,
      description: 'Lista de opções: `{ value, label, disabled? }`.',
    },
    value: {
      control: false,
      description: 'Valor controlado: `string` (single) ou `string[]` (multi).',
    },
    defaultValue: {
      control: false,
      description: 'Valor inicial no modo não controlado.',
    },
    onChange: {
      action: 'onChange',
      description: 'Disparado ao selecionar uma opção.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Dropdown>;

/* ============================
   Wrappers controlados
   ============================ */

const ControladoWrapper = (args: DropdownProps) => {
  const [single, setSingle] = useState<string>('');
  const [multi, setMulti] = useState<string[]>([]);

  if (args.variant === 'multi') {
    return <Dropdown {...args} value={multi} onChange={(v) => { setMulti(v); args.onChange?.(v); }} />;
  }
  return <Dropdown {...args} value={single} onChange={(v) => { setSingle(v); args.onChange?.(v); }} />;
};

/* ============================
   Stories
   ============================ */

export const Playground: Story = {
  render: (args) => <ControladoWrapper {...(args as DropdownProps)} />,
  args: {
    variant: 'single',
    'aria-label': 'Ordenar por',
    placeholder: 'Ordenar por',
    options: opcoesOrdenacao,
    disabled: false,
  },
};

export const Single: Story = {
  render: (args) => <ControladoWrapper {...(args as DropdownProps)} />,
  args: {
    variant: 'single',
    'aria-label': 'Ordenar pedidos',
    placeholder: 'Ordenar por',
    options: opcoesOrdenacao,
  },
};

export const Multi: Story = {
  render: (args) => <ControladoWrapper {...(args as DropdownProps)} />,
  args: {
    variant: 'multi',
    'aria-label': 'Filtrar por status',
    placeholder: 'Status',
    options: opcoesStatus,
  },
};

export const Desabilitado: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem' }}>
      <Dropdown {...(args as DropdownProps)} variant="single" aria-label="Ordenar (desabilitado)" />
      <Dropdown {...(args as DropdownProps)} variant="multi" aria-label="Status (desabilitado)" />
    </div>
  ),
  args: {
    placeholder: 'Desabilitado',
    options: opcoesStatus,
    disabled: true,
  },
};
