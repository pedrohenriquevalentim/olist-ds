import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { Tooltip } from './Tooltip';
import { Icon } from '../Icon';
import { ButtonIcon } from '../ButtonIcon';

const meta: Meta<typeof Tooltip> = {
  title: 'Components/Display & Feedback/Tooltip',
  component: Tooltip,
  parameters: { layout: 'centered' },
  argTypes: {
    content: { control: 'text', description: 'Texto curto exibido no balão.' },
    placement: {
      control: 'select',
      options: ['top', 'bottom', 'left', 'right'],
      description: 'Lado do gatilho em que o balão aparece. A seta fica na borda voltada ao gatilho.',
      table: { defaultValue: { summary: 'top' } },
    },
    open: { control: 'boolean', description: 'Visibilidade controlada.' },
    defaultOpen: { control: 'boolean', description: 'Visibilidade inicial (não controlado).' },
    delay: { control: 'number', description: 'Atraso em milissegundos para abrir.' },
    id: { control: 'text', description: 'Id do balão. Padrão: gerado automaticamente.' },
  },
  args: { content: 'Texto da dica', placement: 'top' },
  decorators: [
    (Story) => (
      <div style={{ padding: '4rem 8rem' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Tooltip>;

export const Playground: Story = {
  render: (args) => (
    <Tooltip {...args}>
      <button type="button">Passe o mouse ou foque</button>
    </Tooltip>
  ),
};

export const Posicoes: Story = {
  name: 'Posições',
  parameters: { layout: 'padded' },
  render: () => (
    <div style={{ display: 'flex', gap: '8rem', padding: '3rem 10rem' }}>
      {(['top', 'bottom', 'left', 'right'] as const).map((placement) => (
        <Tooltip key={placement} content={`Balão ${placement}`} placement={placement} defaultOpen>
          <button type="button">{placement}</button>
        </Tooltip>
      ))}
    </div>
  ),
};

export const ComIconeDeAjuda: Story = {
  name: 'Com ícone de ajuda',
  render: () => (
    <Tooltip content="Explica o que significa este campo">
      <ButtonIcon aria-label="Ajuda" icon={<Icon name="add" size={16} color="currentColor" />} />
    </Tooltip>
  ),
};

export const Controlado: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <button type="button" onClick={() => setOpen((v) => !v)}>
          {open ? 'Esconder dica' : 'Mostrar dica'}
        </button>
        <Tooltip content="Dica controlada" open={open} onOpenChange={setOpen}>
          <span>Termo com dica</span>
        </Tooltip>
      </div>
    );
  },
};
