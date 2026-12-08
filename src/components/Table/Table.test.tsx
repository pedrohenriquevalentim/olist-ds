import { describe, it, expect, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { Table, TableHead, TableBody, TableRow, TableHeadCell, TableCell } from './Table';
import type { TableProps, TableHeadCellProps } from './Table';

const ids = ['a', 'b', 'c'];

const Exemplo = ({
  sortProps,
  ...props
}: Partial<TableProps> & { sortProps?: Partial<TableHeadCellProps> }) => (
  <Table aria-label="Pedidos" rowIds={ids} {...props}>
    <TableHead>
      <TableHeadCell sortable {...sortProps}>Pedido</TableHeadCell>
      <TableHeadCell>Cliente</TableHeadCell>
    </TableHead>
    <TableBody>
      {ids.map((id) => (
        <TableRow key={id} rowId={id}>
          <TableCell>Pedido {id}</TableCell>
          <TableCell secondary>Cliente {id}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);

describe('Table', () => {
  describe('renderização', () => {
    it('renderiza table semântico com cabeçalhos e células', () => {
      render(<Exemplo />);
      expect(screen.getByRole('table', { name: 'Pedidos' })).toBeInTheDocument();
      expect(screen.getAllByRole('columnheader')).toHaveLength(2);
      expect(screen.getAllByRole('columnheader')[0]).toHaveAttribute('scope', 'col');
      expect(screen.getAllByRole('row')).toHaveLength(4);
      expect(screen.getByText('Cliente a')).toBeInTheDocument();
    });

    it('repassa className e atributos nativos ao table', () => {
      render(<Exemplo className="custom" data-testid="tabela" />);
      expect(screen.getByTestId('tabela')).toHaveClass('custom');
    });

    it('não exibe checkboxes sem selectable', () => {
      render(<Exemplo />);
      expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();
    });
  });

  describe('variantes de tamanho', () => {
    it.each(['small', 'medium', 'big'] as const)('aplica o tamanho %s', (size) => {
      render(<Exemplo size={size} data-testid="tabela" />);
      const cls = screen.getByTestId('tabela').className;
      expect(cls).toMatch(new RegExp(`size${size[0].toUpperCase()}${size.slice(1)}`));
    });
  });

  describe('ordenação', () => {
    it('mostra aria-sort conforme a direção', () => {
      const { rerender } = render(<Exemplo sortProps={{ sortDirection: 'none' }} />);
      expect(screen.getAllByRole('columnheader')[0]).toHaveAttribute('aria-sort', 'none');
      rerender(<Exemplo sortProps={{ sortDirection: 'asc' }} />);
      expect(screen.getAllByRole('columnheader')[0]).toHaveAttribute('aria-sort', 'ascending');
      rerender(<Exemplo sortProps={{ sortDirection: 'desc' }} />);
      expect(screen.getAllByRole('columnheader')[0]).toHaveAttribute('aria-sort', 'descending');
    });

    it('cabeçalho não ordenável não tem aria-sort nem botão', () => {
      render(<Exemplo />);
      expect(screen.getAllByRole('columnheader')[1]).not.toHaveAttribute('aria-sort');
      expect(within(screen.getAllByRole('columnheader')[1]).queryByRole('button')).toBeNull();
    });

    it('aciona onSort por clique, Enter e Espaço', async () => {
      const onSort = vi.fn();
      const user = userEvent.setup();
      render(<Exemplo sortProps={{ onSort }} />);
      const botao = screen.getByRole('button', { name: /Pedido/ });
      await user.click(botao);
      botao.focus();
      await user.keyboard('{Enter}');
      await user.keyboard(' ');
      expect(onSort).toHaveBeenCalledTimes(3);
    });

    it('injeta o sortIcon (ReactNode)', () => {
      render(<Exemplo sortProps={{ sortIcon: <svg data-testid="icone" /> }} />);
      expect(screen.getByTestId('icone')).toBeInTheDocument();
    });
  });

  describe('seleção', () => {
    it('marca aria-selected nas linhas selecionadas', () => {
      render(<Exemplo selectable selectedIds={['b']} />);
      const linhas = screen.getAllByRole('row').slice(1);
      expect(linhas[0]).toHaveAttribute('aria-selected', 'false');
      expect(linhas[1]).toHaveAttribute('aria-selected', 'true');
    });

    it('chama onSelectionChange ao marcar e desmarcar uma linha', async () => {
      const onSelectionChange = vi.fn();
      const user = userEvent.setup();
      const { rerender } = render(
        <Exemplo selectable selectedIds={[]} onSelectionChange={onSelectionChange} />,
      );
      await user.click(screen.getAllByRole('checkbox', { name: 'Selecionar linha' })[0]);
      expect(onSelectionChange).toHaveBeenLastCalledWith(['a']);
      rerender(<Exemplo selectable selectedIds={['a']} onSelectionChange={onSelectionChange} />);
      await user.click(screen.getAllByRole('checkbox', { name: 'Selecionar linha' })[0]);
      expect(onSelectionChange).toHaveBeenLastCalledWith([]);
    });

    it('selecionar todos marca todas e limpa', async () => {
      const onSelectionChange = vi.fn();
      const user = userEvent.setup();
      const { rerender } = render(
        <Exemplo selectable selectedIds={[]} onSelectionChange={onSelectionChange} />,
      );
      await user.click(screen.getByRole('checkbox', { name: 'Selecionar todos' }));
      expect(onSelectionChange).toHaveBeenLastCalledWith(ids);
      rerender(<Exemplo selectable selectedIds={ids} onSelectionChange={onSelectionChange} />);
      expect(screen.getByRole('checkbox', { name: 'Selecionar todos' })).toBeChecked();
      await user.click(screen.getByRole('checkbox', { name: 'Selecionar todos' }));
      expect(onSelectionChange).toHaveBeenLastCalledWith([]);
    });

    it('selecionar todos fica indeterminado com seleção parcial', () => {
      render(<Exemplo selectable selectedIds={['a']} />);
      const todos = screen.getByRole('checkbox', { name: 'Selecionar todos' }) as HTMLInputElement;
      expect(todos.indeterminate).toBe(true);
      expect(todos).toHaveAttribute('aria-checked', 'mixed');
    });
  });

  describe('barra de ações em lote', () => {
    it('só mostra a barra com linhas selecionadas e anuncia a contagem', () => {
      const { rerender } = render(
        <Exemplo selectable selectedIds={[]} bulkActions={<button type="button">Excluir</button>} />,
      );
      const regiao = screen.getByRole('region', { name: 'Ações em lote' });
      expect(regiao).toHaveAttribute('aria-live', 'polite');
      expect(screen.queryByText('Excluir')).not.toBeInTheDocument();
      rerender(
        <Exemplo selectable selectedIds={['a', 'b']} bulkActions={<button type="button">Excluir</button>} />,
      );
      expect(screen.getByText('2 selecionados')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Excluir' })).toBeInTheDocument();
    });

    it('usa o singular com uma linha', () => {
      render(
        <Exemplo selectable selectedIds={['a']} bulkActions={<button type="button">Excluir</button>} />,
      );
      expect(screen.getByText('1 selecionado')).toBeInTheDocument();
    });

    it('não renderiza a região sem bulkActions', () => {
      render(<Exemplo selectable selectedIds={['a']} />);
      expect(screen.queryByRole('region')).not.toBeInTheDocument();
    });
  });
});
