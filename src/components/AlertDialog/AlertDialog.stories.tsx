import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { AlertDialog } from './AlertDialog';
import { Button } from '../Button';

const meta: Meta<typeof AlertDialog> = {
  title: 'Components/Display & Feedback/AlertDialog',
  component: AlertDialog,
  parameters: { layout: 'centered' },
  argTypes: {
    open: { control: 'boolean', description: 'Controla a visibilidade do diálogo.' },
    type: {
      control: 'select',
      options: ['default', 'destructive'],
      description: 'Com `destructive`, o botão de confirmação usa `intent="danger"`.',
      table: { defaultValue: { summary: 'default' } },
    },
    title: { control: 'text', description: 'Título do diálogo.' },
    description: { control: 'text', description: 'Texto de apoio com a consequência da ação.' },
    cancelLabel: {
      control: 'text',
      description: 'Rótulo do botão de cancelar.',
      table: { defaultValue: { summary: 'Cancelar' } },
    },
    confirmLabel: { control: 'text', description: 'Rótulo do botão de confirmar.' },
    onCancel: { action: 'onCancel', description: 'Chamado ao cancelar ou pressionar Escape.' },
    onConfirm: { action: 'onConfirm', description: 'Chamado ao confirmar.' },
  },
  args: {
    title: 'Descartar alterações?',
    description: 'As alterações não salvas serão perdidas.',
    confirmLabel: 'Descartar',
    cancelLabel: 'Cancelar',
    type: 'default',
  },
};

export default meta;
type Story = StoryObj<typeof AlertDialog>;

const Demo = (args: React.ComponentProps<typeof AlertDialog>) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Abrir diálogo
      </Button>
      <AlertDialog
        {...args}
        open={open}
        onCancel={() => {
          args.onCancel?.();
          setOpen(false);
        }}
        onConfirm={() => {
          args.onConfirm?.();
          setOpen(false);
        }}
      />
    </>
  );
};

export const Default: Story = { render: (args) => <Demo {...args} /> };

export const Destrutivo: Story = {
  args: {
    type: 'destructive',
    title: 'Excluir produto?',
    description: 'Essa ação não pode ser desfeita.',
    confirmLabel: 'Excluir',
  },
  render: (args) => <Demo {...args} />,
};

export const SemDescricao: Story = {
  args: { description: undefined, title: 'Sair sem salvar?', confirmLabel: 'Sair' },
  render: (args) => <Demo {...args} />,
};
