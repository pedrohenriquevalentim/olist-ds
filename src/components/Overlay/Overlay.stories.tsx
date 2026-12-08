import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { Overlay } from './Overlay';

const meta: Meta<typeof Overlay> = {
  title: 'Components/Overlay/Overlay',
  component: Overlay,
  parameters: { layout: 'fullscreen' },
  argTypes: {
    onClick: { action: 'onClick', description: 'Chamado ao clicar no fundo (não nos filhos).' },
    className: { control: 'text', description: 'Classe para ajustar o alinhamento dos filhos.' },
    children: { control: false, description: 'Conteúdo modal exibido acima do fundo.' },
  },
};

export default meta;
type Story = StoryObj<typeof Overlay>;

export const Sozinho: Story = {};

export const ComPainelCentralizado: Story = {
  render: (args) => (
    <Overlay {...args}>
      <div
        style={{
          boxSizing: 'border-box',
          padding: '1.5rem',
          borderRadius: 'var(--alert-dialog-border-radius-default)',
          background: 'var(--alert-dialog-color-default)',
          color: 'var(--text-paragraph-color)',
        }}
      >
        Painel de exemplo centralizado
      </div>
    </Overlay>
  ),
};
