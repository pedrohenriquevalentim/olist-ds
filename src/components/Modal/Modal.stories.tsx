import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { Modal } from './Modal';
import type { ModalProps } from './Modal';
import { Button } from '../Button';

const meta: Meta<typeof Modal> = {
  title: 'Components/Overlay/Modal',
  component: Modal,
  parameters: { layout: 'centered' },
  argTypes: {
    open: { control: 'boolean', description: 'Controla a visibilidade da janela.' },
    title: { control: 'text', description: 'Título da janela.' },
    closeLabel: {
      control: 'text',
      description: 'Rótulo acessível do botão fechar.',
      table: { defaultValue: { summary: 'Fechar' } },
    },
    onClose: { action: 'onClose', description: 'Chamado ao fechar (botão, fundo ou Escape).' },
  },
  args: {
    title: 'Editar contato',
    closeLabel: 'Fechar',
  },
};

export default meta;
type Story = StoryObj<typeof Modal>;

const Interativo = (args: ModalProps) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="primary" onClick={() => setOpen(true)}>
        Abrir modal
      </Button>
      <Modal
        {...args}
        open={open}
        onClose={() => setOpen(false)}
        actions={
          args.actions && (
            <>
              <Button variant="secondary" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
              <Button variant="primary" onClick={() => setOpen(false)}>
                Salvar
              </Button>
            </>
          )
        }
      />
    </>
  );
};

const Paragrafo = ({ children }: { children: React.ReactNode }) => <p style={{ margin: 0 }}>{children}</p>;

export const Simples: Story = {
  args: { children: <Paragrafo>Atualize as informações de contato do cliente e salve para continuar.</Paragrafo> },
  render: (args) => <Interativo {...args} />,
};

export const ComAcoes: Story = {
  args: {
    actions: true as unknown as React.ReactNode,
    children: <Paragrafo>Revise as informações antes de salvar.</Paragrafo>,
  },
  render: (args) => <Interativo {...args} />,
};

export const ConteudoLongo: Story = {
  args: {
    title: 'Termos de uso',
    actions: true as unknown as React.ReactNode,
    children: (
      <>
        {Array.from({ length: 30 }, (_, i) => (
          <Paragrafo key={i}>
            Linha {i + 1}: o corpo rola internamente enquanto o título e as ações permanecem visíveis.
          </Paragrafo>
        ))}
      </>
    ),
  },
  render: (args) => <Interativo {...args} />,
};
