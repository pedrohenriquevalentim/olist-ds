import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { Link } from './Link';
import { Icon } from '../Icon';

const iconOptions: Record<string, React.ReactNode> = {
  Nenhum: undefined,
  'add': <Icon name="add" size={16} color="currentColor" />,
  'arrow-right': <Icon name="arrow-right" size={16} color="currentColor" />,
  'arrow-down': <Icon name="arrow-down" size={16} color="currentColor" />,
};

/* ============================
   Meta
   ============================ */

const meta: Meta<typeof Link> = {
  title: 'Components/Actions/Link',
  component: Link,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['paragraph', 'description'],
      description: 'Define o tamanho do texto: paragraph (16/24) ou description (14/24).',
      table: { defaultValue: { summary: 'paragraph' } },
    },
    intent: {
      control: 'select',
      options: ['default', 'danger'],
      description: 'Intenção do link. Use `danger` para navegação perigosa ou irreversível.',
      table: { defaultValue: { summary: 'default' } },
    },
    disabled: {
      control: 'boolean',
      description: 'Desabilita o link: aplica `aria-disabled`, remove o `href` e tira do foco.',
      table: { defaultValue: { summary: 'false' } },
    },
    href: {
      control: 'text',
      description: 'Destino da navegação.',
    },
    children: {
      control: 'text',
      description: 'Texto do link.',
    },
    leadIcon: {
      control: { type: 'select' },
      options: Object.keys(iconOptions),
      mapping: iconOptions,
      description: 'Ícone exibido antes do texto. Deve ser um SVG com `currentColor`.',
    },
    actionIcon: {
      control: { type: 'select' },
      options: Object.keys(iconOptions),
      mapping: iconOptions,
      description: 'Ícone exibido depois do texto. Deve ser um SVG com `currentColor`.',
    },
  },
  args: {
    href: '#',
    children: 'Link de exemplo',
    variant: 'paragraph',
    intent: 'default',
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<typeof Link>;

/* ============================
   Stories
   ============================ */

export const Playground: Story = {};

export const Padrao: Story = {
  name: 'Padrão',
  args: { variant: 'paragraph', children: 'Acessar central de ajuda' },
};

export const Descricao: Story = {
  name: 'Descrição',
  args: { variant: 'description', children: 'Ver termos de uso' },
};

export const Danger: Story = {
  args: { intent: 'danger', children: 'Encerrar minha conta' },
};

export const Desabilitado: Story = {
  args: { disabled: true, children: 'Link indisponível' },
};

export const ComIcones: Story = {
  name: 'Com ícones',
  args: {
    children: 'Continuar',
    leadIcon: iconOptions['add'],
    actionIcon: iconOptions['arrow-right'],
  },
};

export const Variantes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Link href="#" variant="paragraph">Parágrafo</Link>
      <Link href="#" variant="description">Descrição</Link>
      <Link href="#" intent="danger">Danger</Link>
      <Link href="#" disabled>Desabilitado</Link>
    </div>
  ),
};
