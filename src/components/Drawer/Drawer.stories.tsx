import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { Drawer } from './Drawer';
import type { DrawerProps } from './Drawer';
import { Button } from '../Button';

const meta: Meta<typeof Drawer> = {
  title: 'Components/Overlay/Drawer',
  component: Drawer,
  parameters: { layout: 'centered' },
  argTypes: {
    open: { control: 'boolean', description: 'Controla a visibilidade do painel.' },
    content: {
      control: 'select',
      options: ['simple', 'media'],
      description: 'Variante: `simple` reserva espaço no topo; `media` mostra a área de mídia.',
      table: { defaultValue: { summary: 'simple' } },
    },
    title: { control: 'text', description: 'Título do painel.' },
    subtitle: { control: 'text', description: 'Texto de apoio abaixo do título.' },
    closeLabel: {
      control: 'text',
      description: 'Rótulo acessível do botão fechar.',
      table: { defaultValue: { summary: 'Fechar' } },
    },
    onClose: { action: 'onClose', description: 'Chamado ao fechar (botão, fundo ou Escape).' },
  },
  args: {
    title: 'Detalhes do pedido',
    subtitle: 'Pedido #1234 · Realizado em 12/11',
    content: 'simple',
    closeLabel: 'Fechar',
  },
};

export default meta;
type Story = StoryObj<typeof Drawer>;

const Interativo = (args: DrawerProps) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="primary" onClick={() => setOpen(true)}>
        Abrir painel
      </Button>
      <Drawer {...args} open={open} onClose={() => setOpen(false)} />
    </>
  );
};

const Paragrafo = ({ children }: { children: React.ReactNode }) => <p style={{ margin: 0 }}>{children}</p>;

const MidiaMock = () => (
  <div
    role="img"
    aria-label="Imagem de destaque"
    style={{
      width: '100%',
      height: '100%',
      background:
        'linear-gradient(135deg, var(--color-background-feedback-brand-subtle), var(--color-background-feedback-informative-subtle))',
    }}
  />
);

const AcoesMock = (setOpen?: (v: boolean) => void) => (
  <>
    <Button variant="secondary" onClick={() => setOpen?.(false)}>
      Cancelar
    </Button>
    <Button variant="primary" onClick={() => setOpen?.(false)}>
      Salvar
    </Button>
  </>
);

export const Simple: Story = {
  render: (args) => (
    <Interativo {...args}>
      <Paragrafo>Itens, valores e dados de entrega do pedido aparecem aqui.</Paragrafo>
    </Interativo>
  ),
};

export const Media: Story = {
  args: { content: 'media', media: <MidiaMock /> },
  render: (args) => (
    <Interativo {...args}>
      <Paragrafo>Descrição do produto com a mídia de destaque acima do conteúdo.</Paragrafo>
    </Interativo>
  ),
};

export const ComAcoes: Story = {
  render: (args) => {
    const Host = () => {
      const [open, setOpen] = useState(false);
      return (
        <>
          <Button variant="primary" onClick={() => setOpen(true)}>
            Abrir painel
          </Button>
          <Drawer {...args} open={open} onClose={() => setOpen(false)} actions={AcoesMock(setOpen)}>
            <Paragrafo>Revise as informações antes de salvar.</Paragrafo>
          </Drawer>
        </>
      );
    };
    return <Host />;
  },
};

export const ConteudoLongo: Story = {
  render: (args) => (
    <Interativo {...args} actions={AcoesMock()}>
      {Array.from({ length: 30 }, (_, i) => (
        <Paragrafo key={i}>
          Linha {i + 1}: o corpo rola internamente enquanto o título e as ações permanecem visíveis.
        </Paragrafo>
      ))}
    </Interativo>
  ),
};
