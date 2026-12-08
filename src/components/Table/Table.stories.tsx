import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableHeadCell,
  TableCell,
} from './Table';
import type { TableProps, TableSortDirection } from './Table';
import { Button } from '../Button';

/* ============================
   Mocks (dados fictícios)
   ============================ */

interface Pedido {
  id: string;
  numero: string;
  cliente: string;
  canal: string;
  total: number;
}

const pedidos: Pedido[] = [
  { id: 'p1', numero: '#1001', cliente: 'Ana Souza', canal: 'Loja própria', total: 189.9 },
  { id: 'p2', numero: '#1002', cliente: 'Bruno Lima', canal: 'Marketplace', total: 74.5 },
  { id: 'p3', numero: '#1003', cliente: 'Carla Mendes', canal: 'Loja própria', total: 320 },
  { id: 'p4', numero: '#1004', cliente: 'Diego Ramos', canal: 'PDV', total: 45.9 },
  { id: 'p5', numero: '#1005', cliente: 'Elisa Prado', canal: 'Marketplace', total: 612.3 },
];

const moeda = (v: number) =>
  v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

/* ============================
   Wrapper controlado
   ============================ */

const Exemplo = (args: TableProps) => {
  const [selecionados, setSelecionados] = useState<string[]>(args.selectedIds ?? []);
  const [direcao, setDirecao] = useState<TableSortDirection>('none');

  const linhas = [...pedidos].sort((a, b) =>
    direcao === 'none' ? 0 : (direcao === 'asc' ? 1 : -1) * (a.total - b.total),
  );

  const alternar = () =>
    setDirecao((d) => (d === 'none' ? 'asc' : d === 'asc' ? 'desc' : 'none'));

  return (
    <Table
      {...args}
      aria-label="Pedidos recentes"
      rowIds={pedidos.map((p) => p.id)}
      selectedIds={selecionados}
      onSelectionChange={(ids) => {
        setSelecionados(ids);
        args.onSelectionChange?.(ids);
      }}
      bulkActions={
        <>
          <Button variant="secondary" size="small" label="Exportar" />
          <Button variant="secondary" intent="danger" size="small" label="Excluir" />
          <Button variant="tertiary" size="small" label="Limpar seleção" onClick={() => setSelecionados([])} />
        </>
      }
    >
      <TableHead>
        <TableHeadCell>Pedido</TableHeadCell>
        <TableHeadCell>Cliente</TableHeadCell>
        <TableHeadCell>Canal</TableHeadCell>
        <TableHeadCell sortable sortDirection={direcao} onSort={alternar}>
          Total
        </TableHeadCell>
      </TableHead>
      <TableBody>
        {linhas.map((p) => (
          <TableRow key={p.id} rowId={p.id} selectLabel={`Selecionar pedido ${p.numero}`}>
            <TableCell>{p.numero}</TableCell>
            <TableCell>{p.cliente}</TableCell>
            <TableCell secondary>{p.canal}</TableCell>
            <TableCell>{moeda(p.total)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

const meta: Meta<typeof Table> = {
  title: 'Components/Data Display/Table',
  component: Table,
  parameters: { layout: 'padded' },
  render: (args) => <Exemplo {...args} />,
  argTypes: {
    size: {
      control: 'select',
      options: ['small', 'medium', 'big'],
      description: 'Altura das linhas: small 32px, medium 36px, big 40px.',
      table: { defaultValue: { summary: 'medium' } },
    },
    selectable: {
      control: 'boolean',
      description: 'Exibe a coluna de checkbox e a barra de ações em lote.',
      table: { defaultValue: { summary: 'false' } },
    },
    selectedIds: {
      control: false,
      description: 'Ids das linhas selecionadas (componente controlado).',
    },
    onSelectionChange: {
      action: 'selecao-alterada',
      description: 'Chamado com a nova lista de ids selecionados.',
    },
    rowIds: { control: false, description: 'Ids de todas as linhas, usados pelo "selecionar todos".' },
    bulkActions: { control: false, description: 'Conteúdo da barra de ações em lote (ReactNode).' },
  },
  args: { size: 'medium', selectable: false },
};

export default meta;
type Story = StoryObj<typeof Table>;

export const Default: Story = {};

export const Pequena: Story = { args: { size: 'small' } };

export const Grande: Story = { args: { size: 'big' } };

export const ComSelecao: Story = { args: { selectable: true } };

export const ComAcoesEmLote: Story = {
  args: { selectable: true, selectedIds: ['p1', 'p3'] },
};
