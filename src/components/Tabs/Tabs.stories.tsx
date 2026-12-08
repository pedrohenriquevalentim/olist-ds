import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { Tabs } from './Tabs';
import { Badge } from '../Badge';

const badge = (texto: string) => (
  <Badge type="status" intent="brand">
    {texto}
  </Badge>
);

const itensBase = [
  { id: 'dados', label: 'Dados' },
  { id: 'historico', label: 'Histórico' },
  { id: 'anexos', label: 'Anexos' },
  { id: 'notas', label: 'Notas' },
  { id: 'config', label: 'Configurações' },
];

const meta: Meta<typeof Tabs> = {
  title: 'Components/Navigation/Tabs',
  component: Tabs,
  parameters: { layout: 'centered' },
  argTypes: {
    items: { control: 'object', description: 'Abas: id, label, badge, disabled e content.' },
    value: { control: 'text', description: 'Id da aba ativa (modo controlado).' },
    defaultValue: { control: 'text', description: 'Id da aba inicial (modo não controlado).' },
    activationMode: {
      control: 'radio',
      options: ['automatic', 'manual'],
      description: 'Automático ativa a aba ao focar com as setas; manual exige Enter ou Space.',
      table: { defaultValue: { summary: 'automatic' } },
    },
    'aria-label': { control: 'text', description: 'Nome acessível da lista de abas.' },
    onChange: { action: 'alterado', description: 'Callback disparado ao ativar uma aba.' },
  },
};

export default meta;
type Story = StoryObj<typeof Tabs>;

export const Playground: Story = {
  args: { 'aria-label': 'Seções do pedido', items: itensBase.slice(0, 3), defaultValue: 'dados' },
};

export const DuasAbas: Story = {
  args: { 'aria-label': 'Visões', items: itensBase.slice(0, 2) },
};

export const TresAbas: Story = {
  args: { 'aria-label': 'Seções do pedido', items: itensBase.slice(0, 3) },
};

export const QuatroAbas: Story = {
  args: { 'aria-label': 'Seções do pedido', items: itensBase.slice(0, 4) },
};

export const CincoAbas: Story = {
  args: { 'aria-label': 'Seções do pedido', items: itensBase },
};

export const ComBadge: Story = {
  args: {
    'aria-label': 'Caixa de entrada',
    items: [
      { id: 'recebidas', label: 'Recebidas', badge: badge('12') },
      { id: 'enviadas', label: 'Enviadas' },
      { id: 'arquivadas', label: 'Arquivadas', badge: badge('3') },
    ],
  },
};

export const ComAbaDesabilitada: Story = {
  args: {
    'aria-label': 'Seções do pedido',
    items: [
      { id: 'dados', label: 'Dados' },
      { id: 'historico', label: 'Histórico', disabled: true },
      { id: 'anexos', label: 'Anexos' },
    ],
  },
};

export const ComPaineis: Story = {
  args: {
    'aria-label': 'Detalhes do pedido',
    items: [
      { id: 'dados', label: 'Dados', content: <p>Dados cadastrais do pedido.</p> },
      { id: 'historico', label: 'Histórico', badge: badge('4'), content: <p>Histórico de alterações do pedido.</p> },
      { id: 'anexos', label: 'Anexos', content: <p>Nenhum anexo enviado.</p> },
    ],
  },
};

export const AtivacaoManual: Story = {
  args: {
    'aria-label': 'Detalhes do pedido',
    activationMode: 'manual',
    items: [
      { id: 'dados', label: 'Dados', content: <p>Use as setas para focar e Enter ou Space para ativar.</p> },
      { id: 'historico', label: 'Histórico', content: <p>Conteúdo do histórico.</p> },
      { id: 'anexos', label: 'Anexos', content: <p>Conteúdo dos anexos.</p> },
    ],
  },
};

export const Controlado: Story = {
  render: () => {
    const [ativa, setAtiva] = useState('historico');
    return (
      <Tabs
        aria-label="Detalhes do pedido"
        value={ativa}
        onChange={setAtiva}
        items={[
          { id: 'dados', label: 'Dados', content: <p>Dados do pedido.</p> },
          { id: 'historico', label: 'Histórico', content: <p>Histórico do pedido.</p> },
        ]}
      />
    );
  },
};
