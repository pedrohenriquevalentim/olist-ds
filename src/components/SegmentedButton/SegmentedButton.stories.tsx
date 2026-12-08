import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { SegmentedButton } from './SegmentedButton';

const IconeLista = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);
const IconeGrade = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <rect x="2" y="2" width="5" height="5" stroke="currentColor" strokeWidth="1.5" />
    <rect x="9" y="2" width="5" height="5" stroke="currentColor" strokeWidth="1.5" />
    <rect x="2" y="9" width="5" height="5" stroke="currentColor" strokeWidth="1.5" />
    <rect x="9" y="9" width="5" height="5" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);
const IconeAjuda = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
    <path d="M6.5 6.5a1.5 1.5 0 1 1 2 1.4c-.4.2-.5.5-.5.9M8 11h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const iconesMock = { nenhum: undefined, lista: IconeLista, grade: IconeGrade };

const opcoesDois = [
  { value: 'lista', label: 'Lista' },
  { value: 'cards', label: 'Cards' },
];
const opcoesTres = [...opcoesDois, { value: 'tabela', label: 'Tabela' }];

const meta: Meta<typeof SegmentedButton> = {
  title: 'Components/Forms/SegmentedButton',
  component: SegmentedButton,
  parameters: { layout: 'centered' },
  argTypes: {
    options: { control: 'object', description: 'Opções do grupo (de 2 a 4): value, label, icon e disabled.' },
    value: { control: 'text', description: 'Valor selecionado (modo controlado).' },
    defaultValue: { control: 'text', description: 'Valor inicial (modo não controlado).' },
    label: { control: 'text', description: 'Rótulo do grupo, também usado como nome acessível.' },
    labelPosition: {
      control: 'radio',
      options: ['horizontal', 'vertical'],
      description: 'Posição do rótulo: ao lado ou acima do controle.',
      table: { defaultValue: { summary: 'horizontal' } },
    },
    tooltip: {
      control: 'select',
      options: ['nenhum', 'ajuda'],
      mapping: { nenhum: undefined, ajuda: IconeAjuda },
      description: 'Slot ao lado do rótulo (ReactNode), normalmente um ícone com Tooltip.',
    },
    disabled: {
      control: 'boolean',
      description: 'Desabilita todo o grupo.',
      table: { defaultValue: { summary: 'false' } },
    },
    onChange: { action: 'alterado', description: 'Callback disparado ao selecionar uma opção.' },
  },
};

export default meta;
type Story = StoryObj<typeof SegmentedButton>;

export const Playground: Story = {
  args: { label: 'Visualização', options: opcoesDois, defaultValue: 'lista' },
};

export const DoisSegmentos: Story = {
  args: { label: 'Visualização', options: opcoesDois, defaultValue: 'lista' },
};

export const Tres: Story = {
  args: { label: 'Visualização', options: opcoesTres, defaultValue: 'cards' },
};

export const ComIcones: Story = {
  argTypes: {
    iconeLista: { control: 'select', options: Object.keys(iconesMock), mapping: iconesMock, description: 'Ícone do primeiro segmento.' },
    iconeCards: { control: 'select', options: Object.keys(iconesMock), mapping: iconesMock, description: 'Ícone do segundo segmento.' },
  } as Story['argTypes'],
  args: { iconeLista: IconeLista, iconeCards: IconeGrade } as Story['args'],
  render: ({ iconeLista, iconeCards, ...args }: Record<string, unknown>) => (
    <SegmentedButton
      {...(args as React.ComponentProps<typeof SegmentedButton>)}
      label="Visualização"
      defaultValue="lista"
      options={[
        { value: 'lista', label: 'Lista', icon: iconeLista as React.ReactNode },
        { value: 'cards', label: 'Cards', icon: iconeCards as React.ReactNode },
      ]}
    />
  ),
};

export const RotuloVertical: Story = {
  args: {
    label: 'Visualização',
    labelPosition: 'vertical',
    tooltip: IconeAjuda,
    options: opcoesTres,
    defaultValue: 'lista',
  },
};

export const Desabilitado: Story = {
  args: { label: 'Visualização', options: opcoesDois, defaultValue: 'lista', disabled: true },
};

export const Controlado: Story = {
  render: () => {
    const [valor, setValor] = useState('lista');
    return <SegmentedButton label="Visualização" options={opcoesDois} value={valor} onChange={setValor} />;
  },
};
