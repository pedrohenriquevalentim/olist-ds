import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { ContextSwitch } from './ContextSwitch';
import type { ContextSwitchOption } from './ContextSwitch';

const options: ContextSwitchOption[] = [
  { value: 'matriz', label: 'Loja Matriz', description: '00.000.000/0001-00' },
  { value: 'filial', label: 'Loja Filial', description: '00.000.000/0002-00' },
  { value: 'outlet', label: 'Loja Outlet' },
];

const IconMock = <svg data-testid="leading-icon" viewBox="0 0 16 16" aria-hidden="true" />;
const ChevronMock = <svg data-testid="chevron-icon" viewBox="0 0 16 16" aria-hidden="true" />;

const getTrigger = () => screen.getByRole('combobox');

describe('ContextSwitch', () => {
  describe('renderização', () => {
    it('renderiza o placeholder quando não há valor', () => {
      render(<ContextSwitch options={options} />);
      expect(getTrigger()).toHaveTextContent('Selecionar contexto');
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });

    it('renderiza o placeholder customizado', () => {
      render(<ContextSwitch options={options} placeholder="Escolha a loja" />);
      expect(getTrigger()).toHaveTextContent('Escolha a loja');
    });

    it('mostra só o nome do contexto atual, sem descrição', () => {
      render(<ContextSwitch options={options} value="matriz" />);
      expect(getTrigger()).toHaveTextContent('Loja Matriz');
      expect(getTrigger()).not.toHaveTextContent('00.000.000/0001-00');
    });

    it('aplica className no wrapper', () => {
      const { container } = render(<ContextSwitch options={options} className="extra" />);
      expect(container.firstChild).toHaveClass('extra');
    });

    it('repassa atributos nativos ao gatilho', () => {
      render(<ContextSwitch options={options} data-testid="gatilho" />);
      expect(screen.getByTestId('gatilho')).toBe(getTrigger());
    });
  });

  describe('ícones', () => {
    it('injeta leadingIcon e chevronIcon', () => {
      render(<ContextSwitch options={options} leadingIcon={IconMock} chevronIcon={ChevronMock} />);
      expect(screen.getByTestId('leading-icon')).toBeInTheDocument();
      expect(screen.getByTestId('chevron-icon')).toBeInTheDocument();
    });

    it('não renderiza leadingIcon quando omitido e usa o chevron padrão', () => {
      render(<ContextSwitch options={options} />);
      expect(screen.queryByTestId('leading-icon')).not.toBeInTheDocument();
      expect(getTrigger().querySelector('svg')).toBeInTheDocument();
    });
  });

  describe('abrir e fechar', () => {
    it('abre a lista ao clicar e mostra as descrições', async () => {
      render(<ContextSwitch options={options} value="matriz" />);
      await userEvent.click(getTrigger());
      expect(screen.getByRole('listbox')).toBeInTheDocument();
      expect(screen.getAllByRole('option')).toHaveLength(3);
      expect(screen.getByText('00.000.000/0002-00')).toBeInTheDocument();
      expect(getTrigger()).toHaveAttribute('aria-expanded', 'true');
    });

    it('fecha ao clicar de novo no gatilho', async () => {
      render(<ContextSwitch options={options} />);
      await userEvent.click(getTrigger());
      await userEvent.click(getTrigger());
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });

    it('fecha ao clicar fora', async () => {
      render(
        <div>
          <ContextSwitch options={options} />
          <button type="button">fora</button>
        </div>,
      );
      await userEvent.click(getTrigger());
      expect(screen.getByRole('listbox')).toBeInTheDocument();
      await userEvent.click(screen.getByText('fora'));
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });

    it('fecha ao perder o foco (Tab)', async () => {
      render(
        <div>
          <ContextSwitch options={options} />
          <button type="button">próximo</button>
        </div>,
      );
      await userEvent.click(getTrigger());
      await userEvent.tab();
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });
  });

  describe('seleção', () => {
    it('chama onChange, fecha a lista e devolve o foco ao gatilho', async () => {
      const onChange = vi.fn();
      render(<ContextSwitch options={options} value="matriz" onChange={onChange} />);
      await userEvent.click(getTrigger());
      await userEvent.click(screen.getByRole('option', { name: /Loja Filial/ }));
      expect(onChange).toHaveBeenCalledWith('filial');
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
      expect(getTrigger()).toHaveFocus();
    });

    it('marca a opção atual com aria-selected', async () => {
      render(<ContextSwitch options={options} value="filial" />);
      await userEvent.click(getTrigger());
      expect(screen.getByRole('option', { name: /Loja Filial/ })).toHaveAttribute('aria-selected', 'true');
      expect(screen.getByRole('option', { name: /Loja Matriz/ })).toHaveAttribute('aria-selected', 'false');
    });
  });

  describe('teclado', () => {
    it('Enter abre a lista e ArrowDown + Enter seleciona', async () => {
      const onChange = vi.fn();
      render(<ContextSwitch options={options} onChange={onChange} />);
      getTrigger().focus();
      await userEvent.keyboard('{Enter}');
      expect(screen.getByRole('listbox')).toBeInTheDocument();
      await userEvent.keyboard('{ArrowDown}{ArrowDown}{Enter}');
      expect(onChange).toHaveBeenCalledWith('filial');
    });

    it('Space abre a lista', async () => {
      render(<ContextSwitch options={options} />);
      getTrigger().focus();
      await userEvent.keyboard(' ');
      expect(screen.getByRole('listbox')).toBeInTheDocument();
    });

    it('ArrowDown abre a lista e ativa o primeiro item via aria-activedescendant', async () => {
      render(<ContextSwitch options={options} />);
      getTrigger().focus();
      await userEvent.keyboard('{ArrowDown}');
      const first = screen.getAllByRole('option')[0];
      expect(getTrigger()).toHaveAttribute('aria-activedescendant', first.id);
    });

    it('ArrowUp abre a lista no último item', async () => {
      const onChange = vi.fn();
      render(<ContextSwitch options={options} onChange={onChange} />);
      getTrigger().focus();
      await userEvent.keyboard('{ArrowUp}{Enter}');
      expect(onChange).toHaveBeenCalledWith('outlet');
    });

    it('Home e End vão às pontas', async () => {
      const onChange = vi.fn();
      render(<ContextSwitch options={options} onChange={onChange} />);
      getTrigger().focus();
      await userEvent.keyboard('{Enter}{End}{Enter}');
      expect(onChange).toHaveBeenLastCalledWith('outlet');
      await userEvent.keyboard('{Enter}{Home}{Enter}');
      expect(onChange).toHaveBeenLastCalledWith('matriz');
    });

    it('Escape fecha a lista sem selecionar', async () => {
      const onChange = vi.fn();
      render(<ContextSwitch options={options} onChange={onChange} />);
      getTrigger().focus();
      await userEvent.keyboard('{Enter}{Escape}');
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
      expect(onChange).not.toHaveBeenCalled();
    });
  });

  describe('acessibilidade', () => {
    it('expõe role combobox, aria-haspopup e aria-expanded', () => {
      render(<ContextSwitch options={options} />);
      expect(getTrigger()).toHaveAttribute('aria-haspopup', 'listbox');
      expect(getTrigger()).toHaveAttribute('aria-expanded', 'false');
      expect(getTrigger()).not.toHaveAttribute('aria-controls');
    });

    it('aria-controls aponta para o listbox quando aberto', async () => {
      render(<ContextSwitch options={options} />);
      await userEvent.click(getTrigger());
      expect(getTrigger()).toHaveAttribute('aria-controls', screen.getByRole('listbox').id);
    });

    it('usa "Contexto: <nome atual>" como aria-label padrão', () => {
      render(<ContextSwitch options={options} value="outlet" />);
      expect(getTrigger()).toHaveAccessibleName('Contexto: Loja Outlet');
    });

    it('aceita aria-label customizado', () => {
      render(<ContextSwitch options={options} value="outlet" aria-label="Trocar loja" />);
      expect(getTrigger()).toHaveAccessibleName('Trocar loja');
    });

    it('usa aria-label "Contexto" sem valor selecionado', () => {
      render(<ContextSwitch options={options} />);
      expect(getTrigger()).toHaveAccessibleName('Contexto');
    });
  });

  describe('desabilitado', () => {
    it('não abre ao clicar nem pelo teclado', async () => {
      render(<ContextSwitch options={options} disabled />);
      expect(getTrigger()).toBeDisabled();
      await userEvent.click(getTrigger());
      fireEvent.keyDown(getTrigger(), { key: 'ArrowDown' });
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });
  });
});
