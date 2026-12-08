import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Tabs } from './Tabs';

const itens = [
  { id: 'dados', label: 'Dados', content: <p>Painel de dados</p> },
  { id: 'historico', label: 'Histórico', content: <p>Painel de histórico</p> },
  { id: 'anexos', label: 'Anexos', content: <p>Painel de anexos</p> },
];
const comDesabilitada = [
  itens[0],
  { ...itens[1], disabled: true },
  itens[2],
];

describe('Tabs', () => {
  describe('Renderização', () => {
    it.each([2, 3, 4, 5])('renderiza %i abas', (n) => {
      const items = Array.from({ length: n }, (_, i) => ({ id: `a${i}`, label: `Aba ${i}` }));
      render(<Tabs items={items} aria-label="Seções" />);
      expect(screen.getAllByRole('tab')).toHaveLength(n);
    });

    it('aplica className e repassa atributos nativos na raiz', () => {
      render(<Tabs items={itens} data-testid="tabs" className="extra" />);
      expect(screen.getByTestId('tabs')).toHaveClass('extra');
    });

    it('seleciona a primeira aba habilitada por padrão', () => {
      render(<Tabs items={[{ ...itens[0], disabled: true }, itens[1]]} />);
      expect(screen.getByRole('tab', { name: 'Histórico' })).toHaveAttribute('aria-selected', 'true');
    });

    it('respeita defaultValue', () => {
      render(<Tabs items={itens} defaultValue="anexos" />);
      expect(screen.getByRole('tab', { name: 'Anexos' })).toHaveAttribute('aria-selected', 'true');
    });
  });

  describe('ARIA', () => {
    it('usa role tablist com nome acessível', () => {
      render(<Tabs items={itens} aria-label="Seções do pedido" />);
      expect(screen.getByRole('tablist', { name: 'Seções do pedido' })).toBeInTheDocument();
    });

    it('abas são botões type button com aria-selected e aria-controls', () => {
      render(<Tabs items={itens} />);
      const aba = screen.getByRole('tab', { name: 'Dados' });
      expect(aba.tagName).toBe('BUTTON');
      expect(aba).toHaveAttribute('type', 'button');
      expect(aba).toHaveAttribute('aria-selected', 'true');
      const painel = screen.getByRole('tabpanel');
      expect(aba).toHaveAttribute('aria-controls', painel.id);
      expect(painel).toHaveAttribute('aria-labelledby', aba.id);
      expect(painel).toHaveAttribute('tabindex', '0');
    });

    it('usa roving tabindex', () => {
      render(<Tabs items={itens} defaultValue="historico" />);
      expect(screen.getByRole('tab', { name: 'Histórico' })).toHaveAttribute('tabindex', '0');
      expect(screen.getByRole('tab', { name: 'Dados' })).toHaveAttribute('tabindex', '-1');
      expect(screen.getByRole('tab', { name: 'Anexos' })).toHaveAttribute('tabindex', '-1');
    });

    it('marca a aba desabilitada', () => {
      render(<Tabs items={comDesabilitada} />);
      expect(screen.getByRole('tab', { name: 'Histórico' })).toBeDisabled();
    });
  });

  describe('Painéis', () => {
    it('mostra só o painel da aba ativa', () => {
      render(<Tabs items={itens} />);
      expect(screen.getByText('Painel de dados')).toBeVisible();
      expect(screen.getByText('Painel de histórico')).not.toBeVisible();
      expect(screen.getAllByRole('tabpanel', { hidden: true })).toHaveLength(3);
    });

    it('não renderiza painel para abas sem content', () => {
      render(<Tabs items={[{ id: 'a', label: 'A' }, { id: 'b', label: 'B', content: 'X' }]} />);
      expect(screen.getAllByRole('tabpanel', { hidden: true })).toHaveLength(1);
      expect(screen.getByRole('tab', { name: 'A' })).not.toHaveAttribute('aria-controls');
    });
  });

  describe('Badge', () => {
    it('renderiza o slot badge ao lado do rótulo', () => {
      render(<Tabs items={[{ id: 'a', label: 'Mensagens', badge: <span data-testid="b">3</span> }]} />);
      expect(screen.getByRole('tab', { name: /Mensagens/ })).toContainElement(screen.getByTestId('b'));
    });
  });

  describe('Seleção', () => {
    it('seleciona por clique e dispara onChange (não controlado)', async () => {
      const onChange = vi.fn();
      render(<Tabs items={itens} onChange={onChange} />);
      await userEvent.click(screen.getByRole('tab', { name: 'Anexos' }));
      expect(onChange).toHaveBeenCalledWith('anexos');
      expect(screen.getByRole('tab', { name: 'Anexos' })).toHaveAttribute('aria-selected', 'true');
      expect(screen.getByText('Painel de anexos')).toBeVisible();
    });

    it('não dispara onChange ao clicar na aba já ativa', async () => {
      const onChange = vi.fn();
      render(<Tabs items={itens} onChange={onChange} />);
      await userEvent.click(screen.getByRole('tab', { name: 'Dados' }));
      expect(onChange).not.toHaveBeenCalled();
    });

    it('não seleciona aba desabilitada', async () => {
      const onChange = vi.fn();
      render(<Tabs items={comDesabilitada} onChange={onChange} />);
      await userEvent.click(screen.getByRole('tab', { name: 'Histórico' }));
      expect(onChange).not.toHaveBeenCalled();
    });

    it('modo controlado só muda pelo value', async () => {
      const onChange = vi.fn();
      const { rerender } = render(<Tabs items={itens} value="dados" onChange={onChange} />);
      await userEvent.click(screen.getByRole('tab', { name: 'Anexos' }));
      expect(onChange).toHaveBeenCalledWith('anexos');
      expect(screen.getByRole('tab', { name: 'Dados' })).toHaveAttribute('aria-selected', 'true');
      rerender(<Tabs items={itens} value="anexos" onChange={onChange} />);
      expect(screen.getByRole('tab', { name: 'Anexos' })).toHaveAttribute('aria-selected', 'true');
    });
  });

  describe('Teclado', () => {
    it('ArrowRight e ArrowLeft movem e ativam (automático) com wrap', async () => {
      render(<Tabs items={itens} />);
      screen.getByRole('tab', { name: 'Dados' }).focus();
      await userEvent.keyboard('{ArrowRight}');
      expect(screen.getByRole('tab', { name: 'Histórico' })).toHaveFocus();
      expect(screen.getByRole('tab', { name: 'Histórico' })).toHaveAttribute('aria-selected', 'true');
      await userEvent.keyboard('{ArrowLeft}{ArrowLeft}');
      expect(screen.getByRole('tab', { name: 'Anexos' })).toHaveFocus();
      expect(screen.getByRole('tab', { name: 'Anexos' })).toHaveAttribute('aria-selected', 'true');
      await userEvent.keyboard('{ArrowRight}');
      expect(screen.getByRole('tab', { name: 'Dados' })).toHaveFocus();
    });

    it('pula abas desabilitadas', async () => {
      render(<Tabs items={comDesabilitada} />);
      screen.getByRole('tab', { name: 'Dados' }).focus();
      await userEvent.keyboard('{ArrowRight}');
      expect(screen.getByRole('tab', { name: 'Anexos' })).toHaveFocus();
      await userEvent.keyboard('{ArrowLeft}');
      expect(screen.getByRole('tab', { name: 'Dados' })).toHaveFocus();
    });

    it('Home e End vão à primeira e à última aba habilitada', async () => {
      render(<Tabs items={comDesabilitada} defaultValue="anexos" />);
      screen.getByRole('tab', { name: 'Anexos' }).focus();
      await userEvent.keyboard('{Home}');
      expect(screen.getByRole('tab', { name: 'Dados' })).toHaveFocus();
      await userEvent.keyboard('{End}');
      expect(screen.getByRole('tab', { name: 'Anexos' })).toHaveFocus();
    });

    it('modo manual: setas movem o foco sem ativar; Enter e Space ativam', async () => {
      const onChange = vi.fn();
      render(<Tabs items={itens} activationMode="manual" onChange={onChange} />);
      screen.getByRole('tab', { name: 'Dados' }).focus();
      await userEvent.keyboard('{ArrowRight}');
      expect(screen.getByRole('tab', { name: 'Histórico' })).toHaveFocus();
      expect(screen.getByRole('tab', { name: 'Dados' })).toHaveAttribute('aria-selected', 'true');
      expect(onChange).not.toHaveBeenCalled();
      await userEvent.keyboard('{Enter}');
      expect(onChange).toHaveBeenCalledTimes(1);
      expect(onChange).toHaveBeenCalledWith('historico');
      await userEvent.keyboard('{ArrowRight}');
      await userEvent.keyboard(' ');
      expect(onChange).toHaveBeenLastCalledWith('anexos');
      expect(onChange).toHaveBeenCalledTimes(2);
    });
  });
});
