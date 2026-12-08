import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { Pagination } from './Pagination';
import type { PaginationProps } from './Pagination';

const Controlada = (args: PaginationProps) => {
  const [page, setPage] = useState(args.page);
  return (
    <Pagination
      {...args}
      page={page}
      onPageChange={(p) => {
        setPage(p);
        args.onPageChange?.(p);
      }}
    />
  );
};

const meta: Meta<typeof Pagination> = {
  title: 'Components/Navigation/Pagination',
  component: Pagination,
  parameters: { layout: 'padded' },
  render: (args) => <Controlada {...args} />,
  argTypes: {
    page: {
      control: { type: 'number', min: 1 },
      description: 'Página atual, a partir de 1 (componente controlado).',
    },
    pageCount: {
      control: { type: 'number', min: 0 },
      description: 'Total de páginas. Com 1 ou menos, nada é renderizado.',
    },
    siblingCount: {
      control: { type: 'number', min: 0, max: 3 },
      description: 'Páginas exibidas de cada lado da atual.',
      table: { defaultValue: { summary: '1' } },
    },
    showPageSelect: {
      control: 'boolean',
      description: 'Exibe o seletor "Escolher página".',
      table: { defaultValue: { summary: 'true' } },
    },
    showIndicator: {
      control: 'boolean',
      description: 'Exibe o indicador "Página X de Y".',
      table: { defaultValue: { summary: 'true' } },
    },
    onPageChange: {
      action: 'pagina-alterada',
      description: 'Chamado com o número da página escolhida.',
    },
    previousIcon: { control: false, description: 'Ícone do botão anterior (ReactNode).' },
    nextIcon: { control: false, description: 'Ícone do botão próximo (ReactNode).' },
    chevronIcon: { control: false, description: 'Ícone de chevron do seletor (ReactNode).' },
  },
  args: { page: 9, pageCount: 20, siblingCount: 1, showPageSelect: true, showIndicator: true },
};

export default meta;
type Story = StoryObj<typeof Pagination>;

export const Default: Story = {};

export const PoucasPaginas: Story = {
  args: { page: 2, pageCount: 5 },
};

export const MuitasPaginas: Story = {
  args: { page: 1, pageCount: 120 },
};

export const NoMeio: Story = {
  args: { page: 60, pageCount: 120 },
};

export const SemSeletor: Story = {
  args: { showPageSelect: false },
};

export const SemIndicador: Story = {
  args: { showIndicator: false },
};
