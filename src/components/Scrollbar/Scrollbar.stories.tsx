import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { Scrollbar } from './Scrollbar';

const paragrafos = Array.from({ length: 14 }, (_, i) => (
  <p key={i} style={{ fontFamily: 'var(--font-family-jakarta)', fontSize: 'var(--text-paragraph-font-size)', margin: '0 0 1rem', color: 'var(--text-paragraph-color)' }}>
    Pedido {1001 + i}: separação concluída e aguardando coleta da transportadora fictícia. Confira os
    itens, a nota fiscal e o endereço de entrega antes de liberar o envio ao cliente.
  </p>
));

const meta: Meta<typeof Scrollbar> = {
  title: 'Components/Layout/Scrollbar',
  component: Scrollbar,
  argTypes: {
    orientation: {
      control: { type: 'select' },
      options: ['vertical', 'horizontal', 'both'],
      description: 'Eixo de rolagem da região.',
    },
    'aria-label': { control: 'text', description: 'Rótulo acessível da região (obrigatório).' },
    className: { control: 'text', description: 'Classe para definir altura ou largura da área.' },
    children: { control: false, description: 'Conteúdo que excede o espaço disponível.' },
  },
  args: { 'aria-label': 'Pedidos recentes', orientation: 'vertical' },
};

export default meta;
type Story = StoryObj<typeof Scrollbar>;

export const Vertical: Story = {
  render: (args) => (
    <Scrollbar {...args} style={{ height: '15rem', width: '28rem' }}>
      {paragrafos}
    </Scrollbar>
  ),
};

export const Horizontal: Story = {
  args: { orientation: 'horizontal', 'aria-label': 'Faixa de produtos' },
  render: (args) => (
    <Scrollbar {...args} style={{ width: '28rem' }}>
      <div style={{ display: 'flex', gap: '1rem', width: 'max-content', paddingBottom: '0.5rem' }}>
        {Array.from({ length: 12 }, (_, i) => (
          <div
            key={i}
            style={{ fontFamily: 'var(--font-family-jakarta)', fontSize: 'var(--text-paragraph-font-size)', padding: '1rem', color: 'var(--text-paragraph-color)', whiteSpace: 'nowrap' }}
          >
            Produto fictício {i + 1}
          </div>
        ))}
      </div>
    </Scrollbar>
  ),
};

export const AmbosOsEixos: Story = {
  args: { orientation: 'both', 'aria-label': 'Tabela de estoque' },
  render: (args) => (
    <Scrollbar {...args} style={{ height: '12rem', width: '24rem' }}>
      <div style={{ fontFamily: 'var(--font-family-jakarta)', fontSize: 'var(--text-paragraph-font-size)', width: '48rem', color: 'var(--text-paragraph-color)' }}>{paragrafos}</div>
    </Scrollbar>
  ),
};
