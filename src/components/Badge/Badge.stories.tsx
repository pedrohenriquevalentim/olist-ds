import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { Badge } from './Badge';
import type { BadgeProps } from './Badge';
import { Icon } from '../Icon';

const iconOptions: Record<string, React.ReactNode> = {
  'Padrão do intent': undefined,
  globe: <Icon name="globe" size={16} color="currentColor" />,
  informative: <Icon name="informative-circle" size={16} color="currentColor" />,
  check: <Icon name="check" size={16} color="currentColor" />,
  alert: <Icon name="alert-circle" size={16} color="currentColor" />,
};

const tagIntents = ['brand', 'accent', 'informative', 'neutral'] as const;
const statusIntents = ['success', 'error', 'warning', 'brand', 'informative', 'neutral'] as const;

const row: React.CSSProperties = { display: 'flex', flexWrap: 'wrap', gap: '0.75rem' };

/* ============================
   Meta
   ============================ */

const meta: Meta<BadgeProps> = {
  title: 'Components/Display & Feedback/Badge',
  component: Badge,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    type: {
      control: 'select',
      options: ['tag', 'status'],
      description: 'Tipo: `tag` (fundo sólido, categoria) ou `status` (fundo suave, situação).',
    },
    intent: {
      control: 'select',
      options: ['brand', 'accent', 'informative', 'neutral', 'success', 'error', 'warning'],
      description:
        'Intenção. `tag`: brand, accent, informative, neutral. `status`: success, error, warning, brand, informative, neutral. Combinações inválidas não compilam.',
    },
    children: {
      control: 'text',
      description: 'Texto do badge (obrigatório).',
    },
    icon: {
      control: { type: 'select' },
      options: Object.keys(iconOptions),
      mapping: iconOptions,
      description: 'Ícone personalizado. Se omitido, usa o ícone padrão do intent. Deve usar `currentColor`.',
    },
  },
  args: {
    type: 'tag',
    intent: 'brand',
    children: 'Texto do badge',
  },
};

export default meta;
type Story = StoryObj<BadgeProps>;

/* ============================
   Stories
   ============================ */

export const Playground: Story = {};

export const Tags: Story = {
  render: () => (
    <div style={row}>
      {tagIntents.map((intent) => (
        <Badge key={intent} type="tag" intent={intent}>
          {intent}
        </Badge>
      ))}
    </div>
  ),
};

export const Status: Story = {
  render: () => (
    <div style={row}>
      {statusIntents.map((intent) => (
        <Badge key={intent} type="status" intent={intent}>
          {intent}
        </Badge>
      ))}
    </div>
  ),
};

export const ComIconePersonalizado: Story = {
  name: 'Com ícone personalizado',
  args: {
    type: 'status',
    intent: 'success',
    children: 'Pedido aprovado',
    icon: iconOptions['check'],
  },
};
