import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { Stepper } from './Stepper';
import { Icon } from '../Icon';

const etapas = [
  { title: 'Dados da loja' },
  { title: 'Endereço' },
  { title: 'Pagamento' },
  { title: 'Revisão' },
];

const etapasComDescricao = [
  { title: 'Dados da loja', description: 'Nome, CNPJ e contato' },
  { title: 'Endereço', description: 'Onde a loja funciona' },
  { title: 'Pagamento', description: 'Forma de recebimento' },
  { title: 'Revisão', description: 'Confira antes de enviar' },
];

const meta: Meta<typeof Stepper> = {
  title: 'Components/Navigation/Stepper',
  component: Stepper,
  parameters: { layout: 'padded' },
  argTypes: {
    orientation: {
      control: 'inline-radio',
      options: ['horizontal', 'vertical'],
      description: 'Direção da lista de etapas.',
      table: { defaultValue: { summary: 'horizontal' } },
    },
    steps: {
      control: 'object',
      description: 'Lista de etapas com `title`, `description` e `icon` opcionais (aceitam ReactNode). O ícone aparece à esquerda do título, em 16px.',
    },
    currentStep: {
      control: { type: 'number', min: 0 },
      description: 'Índice (a partir de 0) da etapa atual. Antes: concluídas; depois: próximas.',
    },
    onStepClick: {
      action: 'etapa-clicada',
      description: 'Quando informado, etapas concluídas viram botões e recebem o índice no clique.',
    },
  },
  args: {
    'aria-label': 'Progresso do cadastro',
    steps: etapas,
    currentStep: 1,
  },
};

export default meta;
type Story = StoryObj<typeof Stepper>;

export const Default: Story = {
  args: { orientation: 'horizontal' },
};

export const Vertical: Story = {
  args: { orientation: 'vertical' },
};

export const ComDescricao: Story = {
  name: 'Com descrição',
  args: { steps: etapasComDescricao, currentStep: 2 },
};

export const VerticalComDescricao: Story = {
  name: 'Vertical com descrição',
  args: { orientation: 'vertical', steps: etapasComDescricao, currentStep: 1 },
};

export const ComIcone: Story = {
  name: 'Com ícone no título',
  args: {
    steps: [
      { title: 'Carrinho', description: 'Itens revisados', icon: <Icon name="package" size={16} /> },
      { title: 'Entrega', description: 'Escolha o endereço', icon: <Icon name="package" size={16} /> },
      { title: 'Pagamento', description: 'Forma de pagamento', icon: <Icon name="package" size={16} /> },
      { title: 'Confirmação', description: 'Revise e finalize', icon: <Icon name="package" size={16} /> },
    ],
    currentStep: 1,
  },
};

export const Navegavel: Story = {
  name: 'Navegável',
  render: (args) => {
    const [atual, setAtual] = useState(2);
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <Stepper
          {...args}
          steps={etapasComDescricao}
          currentStep={atual}
          onStepClick={(i) => setAtual(i)}
        />
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button type="button" disabled={atual === 0} onClick={() => setAtual((a) => a - 1)}>
            Voltar
          </button>
          <button
            type="button"
            disabled={atual === etapasComDescricao.length - 1}
            onClick={() => setAtual((a) => a + 1)}
          >
            Avançar
          </button>
        </div>
      </div>
    );
  },
};
