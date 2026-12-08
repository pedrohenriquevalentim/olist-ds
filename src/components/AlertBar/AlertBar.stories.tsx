import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { AlertBar } from './AlertBar';
import { Link } from '../Link';
import { Icon } from '../Icon';

/* ============================
   Mocks
   ============================ */

const IconeSino = (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15L6 16ZM10 21h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const intents = ['brand', 'neutral', 'informative', 'success', 'warning', 'error'] as const;

/* ============================
   Meta
   ============================ */

const meta: Meta<typeof AlertBar> = {
  title: 'Components/Display & Feedback/AlertBar',
  component: AlertBar,
  parameters: { layout: 'padded' },
  argTypes: {
    intent: {
      control: 'select',
      options: [...intents],
      description: 'Intenção do aviso. Define cores e papel ARIA (`alert` em error, `status` nas demais).',
      table: { defaultValue: { summary: 'neutral' } },
    },
    message: { control: 'text', description: 'Texto do aviso, em uma única linha. Obrigatório.' },
    icon: {
      control: { type: 'select' },
      options: ['Nenhum', 'Sino'],
      mapping: { Nenhum: undefined, Sino: IconeSino },
      description: 'Ícone opcional. Use `currentColor` nos SVGs.',
    },
    onClose: { action: 'onClose', description: 'Exibe o botão de fechar e é chamado ao clicar nele.' },
    closeLabel: { control: 'text', description: 'Rótulo acessível do botão de fechar.', table: { defaultValue: { summary: 'Fechar' } } },
    action: {
      control: { type: 'select' },
      options: ['Nenhuma', 'Link'],
      mapping: { Nenhuma: undefined, Link: <Link href="#">Ver detalhes</Link> },
      description: 'Ação opcional, como um Link ou Button.',
    },
  },
  args: {
    intent: 'neutral',
    message: 'Manutenção programada para domingo, às 22h.',
  },
};

export default meta;
type Story = StoryObj<typeof AlertBar>;

/* ============================
   Stories
   ============================ */

export const Neutro: Story = {};

export const Marca: Story = { args: { intent: 'brand', message: 'Novidade: conheça o novo painel de vendas.' } };

export const Informativo: Story = { args: { intent: 'informative', message: 'Seus pedidos estão sendo sincronizados.' } };

export const Sucesso: Story = { args: { intent: 'success', message: 'Integração com o marketplace concluída.' } };

export const Alerta: Story = { args: { intent: 'warning', message: 'Seu certificado digital vence em 5 dias.' } };

export const Erro: Story = { args: { intent: 'error', message: 'Não foi possível emitir 3 notas fiscais.' } };

export const Intencoes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {intents.map((intent) => (
        <AlertBar key={intent} intent={intent} message={`Aviso com intenção ${intent}.`} />
      ))}
    </div>
  ),
};

export const ComAcao: Story = {
  args: {
    intent: 'warning',
    message: 'Seu certificado digital vence em 5 dias.',
    action: <Link href="#">Ver detalhes</Link>,
  },
};

export const ComIcone: Story = {
  args: {
    intent: 'informative',
    message: 'Você tem 2 pedidos aguardando aprovação.',
    icon: <Icon name="informative-circle" size={24} color="currentColor" />,
    action: <Link href="#">Revisar</Link>,
  },
};

export const Dispensavel: Story = {
  args: {
    intent: 'success',
    message: 'Pedido aprovado com sucesso.',
    icon: <Icon name="informative-circle" size={24} color="currentColor" />,
    onClose: () => {},
  },
};
