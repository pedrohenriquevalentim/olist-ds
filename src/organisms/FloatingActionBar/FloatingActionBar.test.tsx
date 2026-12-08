import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FloatingActionBar } from './FloatingActionBar';
import { Button } from '../../components/Button';

describe('FloatingActionBar', () => {
  describe('Renderização básica', () => {
    it('renderiza como região com rótulo acessível padrão', () => {
      render(<FloatingActionBar selectedCount={2} />);
      expect(screen.getByRole('region', { name: 'Ações da seleção' })).toBeInTheDocument();
    });

    it('aceita aria-label, className e atributos nativos', () => {
      render(<FloatingActionBar aria-label="Ações em massa" className="custom" data-testid="barra" />);
      expect(screen.getByRole('region', { name: 'Ações em massa' })).toBeInTheDocument();
      expect(screen.getByTestId('barra')).toHaveClass('custom');
    });
  });

  describe('Modo seleção', () => {
    it('exibe o contador no plural', () => {
      render(<FloatingActionBar selectedCount={3} />);
      expect(screen.getByText('3 selecionados')).toBeInTheDocument();
    });

    it('exibe o contador no singular', () => {
      render(<FloatingActionBar selectedCount={1} />);
      expect(screen.getByText('1 selecionado')).toBeInTheDocument();
    });

    it('anuncia o contador com aria-live polite', () => {
      render(<FloatingActionBar selectedCount={3} />);
      expect(screen.getByText('3 selecionados')).toHaveAttribute('aria-live', 'polite');
    });

    it('injeta actions e moreActions como ReactNode', () => {
      render(
        <FloatingActionBar
          selectedCount={2}
          actions={<Button size="small" variant="secondary" label="Excluir" />}
          moreActions={<button type="button">Mais</button>}
        />,
      );
      expect(screen.getByRole('button', { name: 'Excluir' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Mais' })).toBeInTheDocument();
    });

    it('não exibe limpar sem onClear', () => {
      render(<FloatingActionBar selectedCount={2} />);
      expect(screen.queryByRole('button', { name: 'Limpar seleção' })).not.toBeInTheDocument();
    });

    it('exibe limpar e chama onClear', async () => {
      const onClear = vi.fn();
      render(<FloatingActionBar selectedCount={2} onClear={onClear} />);
      await userEvent.click(screen.getByRole('button', { name: 'Limpar seleção' }));
      expect(onClear).toHaveBeenCalledTimes(1);
    });
  });

  describe('Modo alterações', () => {
    it('exibe o aviso padrão e o rótulo da região', () => {
      render(<FloatingActionBar mode="alteracoes" />);
      expect(screen.getByText('Alterações não salvas')).toBeInTheDocument();
      expect(screen.getByRole('region', { name: 'Alterações pendentes' })).toBeInTheDocument();
    });

    it('chama onDiscard e onSave', async () => {
      const onDiscard = vi.fn();
      const onSave = vi.fn();
      render(<FloatingActionBar mode="alteracoes" onDiscard={onDiscard} onSave={onSave} />);
      await userEvent.click(screen.getByRole('button', { name: 'Descartar' }));
      await userEvent.click(screen.getByRole('button', { name: 'Salvar' }));
      expect(onDiscard).toHaveBeenCalledTimes(1);
      expect(onSave).toHaveBeenCalledTimes(1);
    });

    it('aceita mensagem e rótulos personalizados', () => {
      render(<FloatingActionBar mode="alteracoes" message="Você editou o produto" discardLabel="Cancelar" saveLabel="Publicar" />);
      expect(screen.getByText('Você editou o produto')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Cancelar' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Publicar' })).toBeInTheDocument();
    });

    it('não exibe o contador de seleção', () => {
      render(<FloatingActionBar mode="alteracoes" selectedCount={4} />);
      expect(screen.queryByText(/selecionado/)).not.toBeInTheDocument();
    });
  });
});
