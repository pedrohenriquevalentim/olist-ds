import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { Breadcrumb } from './Breadcrumb';
import { Icon } from '../Icon';

const homeIcon = <Icon name="home" size={16} color="currentColor" />;

const niveis = [
  { label: 'Produtos', href: '#produtos' },
  { label: 'Categorias', href: '#categorias' },
  { label: 'Calçados', href: '#calcados' },
  { label: 'Tênis', href: '#tenis' },
  { label: 'Tênis de corrida' },
];

const meta: Meta<typeof Breadcrumb> = {
  title: 'Components/Navigation/Breadcrumb',
  component: Breadcrumb,
  parameters: { layout: 'padded' },
  argTypes: {
    items: {
      control: 'object',
      description:
        'Níveis da trilha com `label` (ReactNode), `href` e `onClick` opcionais. O último é a página atual e não é clicável.',
    },
    homeIcon: {
      control: { type: 'select' },
      options: ['Nenhum', 'home', 'home-fill'],
      mapping: {
        Nenhum: undefined,
        home: <Icon name="home" size={16} color="currentColor" />,
        'home-fill': <Icon name="home-fill" size={16} color="currentColor" />,
      },
      description: 'Ícone do item inicial. Sem ele, o item inicial não é exibido.',
    },
    homeHref: {
      control: 'text',
      description: 'Destino do item inicial.',
    },
    homeLabel: {
      control: 'text',
      description: 'Nome acessível do item inicial.',
      table: { defaultValue: { summary: 'Início' } },
    },
    'aria-label': {
      control: 'text',
      description: 'Nome acessível da navegação.',
      table: { defaultValue: { summary: 'Você está aqui' } },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Breadcrumb>;

export const Playground: Story = {
  args: {
    items: niveis.slice(0, 3).map((n, i, arr) => (i === arr.length - 1 ? { label: n.label } : n)),
    homeIcon,
    homeHref: '#inicio',
  },
};

export const UmNivel: Story = {
  name: '1 nível',
  args: { items: [{ label: 'Produtos' }] },
};

export const DoisNiveis: Story = {
  name: '2 níveis',
  args: { items: [{ label: 'Produtos', href: '#produtos' }, { label: 'Categorias' }] },
};

export const TresNiveis: Story = {
  name: '3 níveis',
  args: { items: [...niveis.slice(0, 2), { label: 'Calçados' }] },
};

export const QuatroNiveis: Story = {
  name: '4 níveis',
  args: { items: [...niveis.slice(0, 3), { label: 'Tênis' }] },
};

export const CincoNiveis: Story = {
  name: '5 níveis',
  args: { items: niveis },
};

export const ComHome: Story = {
  name: 'Com item inicial (home)',
  args: { homeIcon, homeHref: '#inicio', items: [...niveis.slice(0, 2), { label: 'Calçados' }] },
};

export const ComOnClick: Story = {
  name: 'Com onClick (navegação via router)',
  render: () => {
    const [ultimo, setUltimo] = React.useState('Nenhum nível clicado');
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--shape-spacing-x2-16px)' }}>
        <Breadcrumb
          homeIcon={homeIcon}
          homeHref="#inicio"
          items={[
            {
              label: 'Produtos',
              href: '#produtos',
              onClick: (e) => {
                e.preventDefault();
                setUltimo('Produtos');
              },
            },
            {
              label: 'Categorias',
              onClick: () => setUltimo('Categorias'),
            },
            { label: 'Calçados' },
          ]}
        />
        <span>Último clique: {ultimo}</span>
      </div>
    );
  },
};
