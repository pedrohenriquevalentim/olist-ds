import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { Toast } from './Toast';

/* ============================
   Mocks
   ============================ */

const IconeSino = (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15L6 16ZM10 21h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ============================
   Meta
   ============================ */

const meta: Meta<typeof Toast> = {
  title: 'Components/Display & Feedback/Toast',
  component: Toast,
  parameters: { layout: 'centered' },
  argTypes: {
    intent: {
      control: 'select',
      options: ['neutral', 'informative', 'success', 'warning', 'error', 'loading'],
      description: 'Intenção da mensagem. Define cores, ícone padrão e papel ARIA (`alert` em error, `status` nas demais).',
      table: { defaultValue: { summary: 'neutral' } },
    },
    title: { control: 'text', description: 'Texto principal. Obrigatório.' },
    description: { control: 'text', description: 'Texto de apoio, abaixo do título.' },
    icon: {
      control: { type: 'select' },
      options: ['Padrão da intenção', 'Sino'],
      mapping: { 'Padrão da intenção': undefined, Sino: IconeSino },
      description: 'Substitui o ícone padrão. Use `currentColor` nos SVGs.',
    },
    action: { control: 'object', description: 'Ação rápida `{ label, onClick }` ou ReactNode.' },
    onClose: { action: 'fechado', description: 'Se omitido, o botão fechar não aparece.' },
    duration: {
      control: 'number',
      description: 'Fecha sozinho após N ms (mínimo 5000). Pausa no hover e no foco. Ignorado em `loading`.',
    },
    closeLabel: { control: 'text', description: 'Rótulo acessível do botão fechar.' },
  },
  args: {
    intent: 'neutral',
    title: 'Pedido salvo',
  },
};

export default meta;
type Story = StoryObj<typeof Toast>;

/* ============================
   Stories
   ============================ */

export const Neutro: Story = {
  args: { intent: 'neutral', title: 'Rascunho atualizado', description: 'Última edição às 14h32.' },
};

export const Informativo: Story = {
  args: { intent: 'informative', title: 'Nova versão disponível', description: 'Recarregue a página para atualizar.' },
};

export const Sucesso: Story = {
  args: { intent: 'success', title: 'Pedido salvo', description: 'As alterações foram aplicadas.' },
};

export const Alerta: Story = {
  args: { intent: 'warning', title: 'Estoque baixo', description: 'Restam 3 unidades deste produto.' },
};

export const Erro: Story = {
  args: { intent: 'error', title: 'Não foi possível salvar', description: 'Verifique sua conexão e tente novamente.' },
};

export const Carregando: Story = {
  args: { intent: 'loading', title: 'Enviando pedido', description: 'Isso pode levar alguns segundos.' },
};

export const SemDescricao: Story = {
  args: { intent: 'success', title: 'Produto publicado' },
};

export const ComDescricao: Story = {
  args: { intent: 'informative', title: 'Importação iniciada', description: 'Avisaremos quando terminar.' },
};

export const ComAcao: Story = {
  args: {
    intent: 'neutral',
    title: 'Item removido',
    action: { label: 'Desfazer', onClick: () => undefined },
  },
};

export const ComFechar: Story = {
  args: { intent: 'success', title: 'Pedido salvo', onClose: () => undefined },
};

export const ComIconePersonalizado: Story = {
  args: { intent: 'informative', title: 'Você tem 2 avisos', icon: IconeSino },
};

export const Completo: Story = {
  args: {
    intent: 'error',
    title: 'Falha ao emitir nota',
    description: 'A SEFAZ não respondeu.',
    action: { label: 'Tentar de novo', onClick: () => undefined },
    onClose: () => undefined,
  },
};

export const AutoDismiss: Story = {
  parameters: {
    docs: { description: { story: 'Fecha sozinho após 5 segundos. Passe o mouse ou foque para pausar.' } },
  },
  render: (args) => {
    const [aberto, setAberto] = useState(true);
    return aberto ? (
      <Toast {...args} onClose={() => setAberto(false)} />
    ) : (
      <button type="button" onClick={() => setAberto(true)}>Mostrar novamente</button>
    );
  },
  args: { intent: 'success', title: 'Pedido salvo', duration: 5000 },
};

export const Intencoes: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '26rem' }}>
      <Toast intent="neutral" title="Neutro" description="Mensagem sem ênfase." />
      <Toast intent="informative" title="Informativo" description="Algo que você deve saber." />
      <Toast intent="success" title="Sucesso" description="A ação foi concluída." />
      <Toast intent="warning" title="Alerta" description="Atenção a este ponto." />
      <Toast intent="error" title="Erro" description="Algo deu errado." />
      <Toast intent="loading" title="Carregando" description="Aguarde um instante." />
    </div>
  ),
};
