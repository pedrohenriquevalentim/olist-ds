import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { ProductSwitch } from './ProductSwitch';
import type { ProductSwitchProps, ProdutoId } from './ProductSwitch';

/* ============================
   Mocks
   ============================ */

const todosProdutos: ProdutoId[] = ['erp', 'hub', 'pdv', 'conta', 'envios', 'ia', 'ecom', 'credito'];

const contratadosPadrao: ProdutoId[] = ['erp', 'hub', 'pdv', 'conta'];

const naoAtivadosPadrao = [
  { id: 'envios' as const, href: 'https://exemplo.com/envios' },
  { id: 'ia' as const, href: 'https://exemplo.com/lis' },
  { id: 'ecom' as const, href: 'https://exemplo.com/ecommerce' },
  { id: 'credito' as const, href: 'https://exemplo.com/credito' },
];

const meta: Meta<ProductSwitchProps> = {
  title: 'Components/Navigation/ProductSwitch',
  component: ProductSwitch,
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div style={{ minHeight: '34rem', padding: '1rem' }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    produtoAtual: { control: 'select', options: todosProdutos, description: 'Produto em uso.' },
    produtosContratados: { control: 'object', description: 'Produtos contratados (tiles).' },
    produtosNaoAtivados: { control: 'object', description: 'Produtos não ativados, com href do "Conhecer".' },
    mode: { control: 'inline-radio', options: ['expandido', 'compacto'], description: 'Tamanho do gatilho.' },
    mostrarLegenda: { control: 'boolean', description: 'Exibe a legenda "Produtos Olist".' },
    open: { control: 'boolean', description: 'Abertura controlada.' },
    onSelecionarProduto: { action: 'produto selecionado' },
    onOpenChange: { action: 'abertura alterada' },
  },
  args: {
    produtoAtual: 'erp',
    produtosContratados: contratadosPadrao,
    produtosNaoAtivados: naoAtivadosPadrao,
    mode: 'expandido',
    mostrarLegenda: true,
  },
};

export default meta;
type Story = StoryObj<ProductSwitchProps>;

export const Expandido: Story = {};

export const Compacto: Story = {
  args: { mode: 'compacto' },
};

export const SemLegenda: Story = {
  args: { mostrarLegenda: false },
};

export const Aberto: Story = {
  args: { defaultOpen: true },
};

export const AbertoCompacto: Story = {
  args: { defaultOpen: true, mode: 'compacto' },
};

export const ProdutoAtualPorProduto: Story = {
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div style={{ padding: '1rem' }}>
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, 15rem)', gap: '1rem' }}>
      {todosProdutos.map((id) => (
        <ProductSwitch
          key={id}
          {...args}
          produtoAtual={id}
          produtosContratados={todosProdutos.filter((p) => p !== id).slice(0, 3)}
          produtosNaoAtivados={[]}
        />
      ))}
    </div>
  ),
};
