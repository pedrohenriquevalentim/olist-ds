import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { List, ListItem } from './List';
import type { ListOption } from './List';

const IconeMock = (
  <svg data-testid="icone-mock" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3 8l4 4 6-6" stroke="currentColor" />
  </svg>
);

const items: ListOption[] = [
  { value: 'a', label: 'Pedidos' },
  { value: 'b', label: 'Produtos' },
  { value: 'c', label: 'Indisponível', disabled: true },
  { value: 'd', label: 'Estoque' },
];

describe('List', () => {
  describe('renderização', () => {
    it('renderiza listbox com options', () => {
      render(<List aria-label="Módulos" items={items} />);
      expect(screen.getByRole('listbox', { name: 'Módulos' })).toBeInTheDocument();
      expect(screen.getAllByRole('option')).toHaveLength(4);
    });

    it('mostra mensagem quando não há itens', () => {
      render(<List aria-label="Módulos" items={[]} />);
      expect(screen.getByText('Nenhuma opção disponível')).toBeInTheDocument();
    });

    it('renderiza descrição e ícone (ReactNode)', () => {
      render(
        <List
          aria-label="Contas"
          items={[{ value: 'x', label: 'Loja A', description: 'Matriz', icon: IconeMock }]}
        />,
      );
      expect(screen.getByText('Matriz')).toBeInTheDocument();
      expect(screen.getByTestId('icone-mock')).toBeInTheDocument();
    });

    it('não renderiza ícone quando não informado', () => {
      render(<List aria-label="Módulos" items={items} />);
      expect(screen.queryByTestId('icone-mock')).not.toBeInTheDocument();
    });

    it('aplica className e limita altura por maxVisibleItems', () => {
      render(<List aria-label="Módulos" items={items} className="extra" maxVisibleItems={5} />);
      const list = screen.getByRole('listbox');
      expect(list).toHaveClass('extra');
      expect(list.style.maxHeight).toContain('* 5');
    });
  });

  describe('ARIA', () => {
    it('seleção única não tem aria-multiselectable', () => {
      render(<List aria-label="Módulos" items={items} value="a" />);
      expect(screen.getByRole('listbox')).not.toHaveAttribute('aria-multiselectable');
      expect(screen.getByRole('option', { name: 'Pedidos' })).toHaveAttribute('aria-selected', 'true');
      expect(screen.getByRole('option', { name: 'Produtos' })).toHaveAttribute('aria-selected', 'false');
    });

    it('múltipla define aria-multiselectable e aria-selected', () => {
      render(<List aria-label="Módulos" items={items} multiple value={['a', 'd']} />);
      expect(screen.getByRole('listbox')).toHaveAttribute('aria-multiselectable', 'true');
      expect(screen.getByRole('option', { name: 'Estoque' })).toHaveAttribute('aria-selected', 'true');
    });

    it('marca aria-disabled nos itens desabilitados', () => {
      render(<List aria-label="Módulos" items={items} />);
      expect(screen.getByRole('option', { name: 'Indisponível' })).toHaveAttribute('aria-disabled', 'true');
    });

    it('checkbox do modo múltiplo fica fora do tab order e da árvore de acessibilidade', () => {
      render(<List aria-label="Módulos" items={items} multiple value={[]} />);
      const checkbox = document.querySelector('input[type="checkbox"]') as HTMLInputElement;
      expect(checkbox).toHaveAttribute('tabindex', '-1');
      expect(checkbox.closest('[aria-hidden="true"]')).not.toBeNull();
    });
  });

  describe('seleção', () => {
    it('chama onChange com o valor em seleção única', async () => {
      const onChange = vi.fn();
      render(<List aria-label="Módulos" items={items} onChange={onChange} />);
      await userEvent.click(screen.getByRole('option', { name: 'Produtos' }));
      expect(onChange).toHaveBeenCalledWith('b');
    });

    it('alterna valores em seleção múltipla', async () => {
      const onChange = vi.fn();
      render(<List aria-label="Módulos" items={items} multiple value={['a']} onChange={onChange} />);
      await userEvent.click(screen.getByRole('option', { name: 'Produtos' }));
      expect(onChange).toHaveBeenLastCalledWith(['a', 'b']);
      await userEvent.click(screen.getByRole('option', { name: 'Pedidos' }));
      expect(onChange).toHaveBeenLastCalledWith([]);
    });

    it('ignora clique em item desabilitado', async () => {
      const onChange = vi.fn();
      render(<List aria-label="Módulos" items={items} onChange={onChange} />);
      await userEvent.click(screen.getByRole('option', { name: 'Indisponível' }));
      expect(onChange).not.toHaveBeenCalled();
    });
  });

  describe('teclado', () => {
    it('navega com setas pulando desabilitados e seleciona com Enter', async () => {
      const onChange = vi.fn();
      render(<List aria-label="Módulos" items={items} onChange={onChange} />);
      const list = screen.getByRole('listbox');
      list.focus();
      await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}');
      expect(list).toHaveAttribute('aria-activedescendant', screen.getByRole('option', { name: 'Estoque' }).id);
      await userEvent.keyboard('{Enter}');
      expect(onChange).toHaveBeenCalledWith('d');
    });

    it('Home e End vão para o primeiro e último itens habilitados', async () => {
      render(<List aria-label="Módulos" items={items} />);
      const list = screen.getByRole('listbox');
      list.focus();
      await userEvent.keyboard('{End}');
      expect(list).toHaveAttribute('aria-activedescendant', screen.getByRole('option', { name: 'Estoque' }).id);
      await userEvent.keyboard('{Home}');
      expect(list).toHaveAttribute('aria-activedescendant', screen.getByRole('option', { name: 'Pedidos' }).id);
    });

    it('com activeIndex controlado pelo pai, não é focável e destaca o item', () => {
      render(<List aria-label="Módulos" items={items} activeIndex={1} />);
      const list = screen.getByRole('listbox');
      expect(list).not.toHaveAttribute('tabindex');
      expect(list).not.toHaveAttribute('aria-activedescendant');
      expect(screen.getByRole('option', { name: 'Produtos' }).className).toMatch(/itemActive/);
    });
  });
});

describe('ListItem', () => {
  it('renderiza como option com rótulo e estado selecionado', () => {
    render(
      <ul role="listbox" aria-label="Teste">
        <ListItem label="Item" selected />
      </ul>,
    );
    expect(screen.getByRole('option', { name: 'Item' })).toHaveAttribute('aria-selected', 'true');
  });

  it('usa checked para aria-selected quando informado', () => {
    render(
      <ul role="listbox" aria-label="Teste">
        <ListItem label="Item" checked />
      </ul>,
    );
    expect(screen.getByRole('option', { name: 'Item' })).toHaveAttribute('aria-selected', 'true');
    expect(document.querySelector('input[type="checkbox"]')).toBeChecked();
  });
});
