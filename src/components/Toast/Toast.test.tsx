import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import React from 'react';
import { Toast } from './Toast';
import type { ToastIntent } from './Toast';

const IconeMock = (
  <svg data-testid="icone-mock" viewBox="0 0 16 16">
    <path d="M3 8l4 4 6-6" stroke="currentColor" />
  </svg>
);

afterEach(() => {
  vi.useRealTimers();
});

describe('Toast', () => {
  describe('renderização', () => {
    it('renderiza título e descrição', () => {
      render(<Toast title="Pedido salvo" description="As alterações foram aplicadas." />);
      expect(screen.getByText('Pedido salvo')).toBeInTheDocument();
      expect(screen.getByText('As alterações foram aplicadas.')).toBeInTheDocument();
    });

    it('não renderiza descrição quando omitida', () => {
      const { container } = render(<Toast title="Pedido salvo" />);
      expect(container.querySelectorAll('p')).toHaveLength(1);
    });

    it.each<ToastIntent>(['neutral', 'informative', 'success', 'warning', 'error', 'loading'])(
      'renderiza a intenção %s com ícone aria-hidden',
      (intent) => {
        const { container } = render(<Toast intent={intent} title="Mensagem" />);
        const wrapper = container.querySelector('[aria-hidden="true"]');
        expect(wrapper).toBeInTheDocument();
        expect(wrapper?.querySelector('svg')).toBeInTheDocument();
      },
    );

    it('usa neutral por padrão', () => {
      render(<Toast title="Mensagem" />);
      expect(screen.getByRole('status').className).toMatch(/neutral/);
    });

    it('aplica className e repassa atributos nativos', () => {
      render(<Toast title="Mensagem" className="extra" data-testid="toast" />);
      expect(screen.getByTestId('toast')).toHaveClass('extra');
    });
  });

  describe('ícone', () => {
    it('injeta o ReactNode do ícone', () => {
      render(<Toast title="Mensagem" icon={IconeMock} />);
      expect(screen.getByTestId('icone-mock')).toBeInTheDocument();
    });

    it('renderiza spinner no loading', () => {
      render(<Toast intent="loading" title="Salvando" />);
      expect(screen.getByTestId('toast-spinner')).toBeInTheDocument();
    });

    it('permite ícone próprio no loading', () => {
      render(<Toast intent="loading" title="Salvando" icon={IconeMock} />);
      expect(screen.getByTestId('icone-mock')).toBeInTheDocument();
      expect(screen.queryByTestId('toast-spinner')).not.toBeInTheDocument();
    });
  });

  describe('acessibilidade', () => {
    it.each<ToastIntent>(['neutral', 'informative', 'success', 'warning', 'loading'])(
      '%s usa role status e aria-live polite',
      (intent) => {
        render(<Toast intent={intent} title="Mensagem" />);
        const el = screen.getByRole('status');
        expect(el).toHaveAttribute('aria-live', 'polite');
      },
    );

    it('error usa role alert e aria-live assertive', () => {
      render(<Toast intent="error" title="Falha" />);
      const el = screen.getByRole('alert');
      expect(el).toHaveAttribute('aria-live', 'assertive');
    });
  });

  describe('ação', () => {
    it('renderiza botão e dispara onClick', () => {
      const onClick = vi.fn();
      render(<Toast title="Item removido" action={{ label: 'Desfazer', onClick }} />);
      fireEvent.click(screen.getByRole('button', { name: 'Desfazer' }));
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('aceita ReactNode como ação', () => {
      render(<Toast title="Item removido" action={<a href="#detalhes">Ver detalhes</a>} />);
      expect(screen.getByRole('link', { name: 'Ver detalhes' })).toBeInTheDocument();
    });

    it('não renderiza ação por padrão', () => {
      render(<Toast title="Mensagem" />);
      expect(screen.queryByRole('button')).not.toBeInTheDocument();
    });
  });

  describe('fechar', () => {
    it('não exibe botão fechar sem onClose', () => {
      render(<Toast title="Mensagem" />);
      expect(screen.queryByRole('button', { name: 'Fechar notificação' })).not.toBeInTheDocument();
    });

    it('exibe botão fechar com aria-label e chama onClose', () => {
      const onClose = vi.fn();
      render(<Toast title="Mensagem" onClose={onClose} />);
      fireEvent.click(screen.getByRole('button', { name: 'Fechar notificação' }));
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('Escape com foco dentro fecha', () => {
      const onClose = vi.fn();
      render(<Toast title="Mensagem" onClose={onClose} />);
      const botao = screen.getByRole('button', { name: 'Fechar notificação' });
      botao.focus();
      fireEvent.keyDown(botao, { key: 'Escape' });
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('Escape sem onClose não quebra', () => {
      render(<Toast title="Mensagem" />);
      expect(() => fireEvent.keyDown(screen.getByRole('status'), { key: 'Escape' })).not.toThrow();
    });
  });

  describe('auto-dismiss', () => {
    it('fecha após a duração', () => {
      vi.useFakeTimers();
      const onClose = vi.fn();
      render(<Toast title="Mensagem" onClose={onClose} duration={6000} />);
      act(() => {
        vi.advanceTimersByTime(5999);
      });
      expect(onClose).not.toHaveBeenCalled();
      act(() => {
        vi.advanceTimersByTime(1);
      });
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('aplica o mínimo de 5000ms', () => {
      vi.useFakeTimers();
      const onClose = vi.fn();
      render(<Toast title="Mensagem" onClose={onClose} duration={1000} />);
      act(() => {
        vi.advanceTimersByTime(4999);
      });
      expect(onClose).not.toHaveBeenCalled();
      act(() => {
        vi.advanceTimersByTime(1);
      });
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('não fecha sozinho sem duration', () => {
      vi.useFakeTimers();
      const onClose = vi.fn();
      render(<Toast title="Mensagem" onClose={onClose} />);
      act(() => {
        vi.advanceTimersByTime(60000);
      });
      expect(onClose).not.toHaveBeenCalled();
    });

    it('pausa no hover e retoma ao sair', () => {
      vi.useFakeTimers();
      const onClose = vi.fn();
      render(<Toast title="Mensagem" onClose={onClose} duration={5000} />);
      const toast = screen.getByRole('status');
      fireEvent.mouseEnter(toast);
      act(() => {
        vi.advanceTimersByTime(20000);
      });
      expect(onClose).not.toHaveBeenCalled();
      fireEvent.mouseLeave(toast);
      act(() => {
        vi.advanceTimersByTime(5000);
      });
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('pausa no foco e retoma ao perder o foco', () => {
      vi.useFakeTimers();
      const onClose = vi.fn();
      render(<Toast title="Mensagem" onClose={onClose} duration={5000} />);
      const botao = screen.getByRole('button', { name: 'Fechar notificação' });
      fireEvent.focus(botao);
      act(() => {
        vi.advanceTimersByTime(20000);
      });
      expect(onClose).not.toHaveBeenCalled();
      fireEvent.blur(botao, { relatedTarget: null });
      act(() => {
        vi.advanceTimersByTime(5000);
      });
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('loading nunca fecha sozinho', () => {
      vi.useFakeTimers();
      const onClose = vi.fn();
      render(<Toast intent="loading" title="Salvando" onClose={onClose} duration={5000} />);
      act(() => {
        vi.advanceTimersByTime(60000);
      });
      expect(onClose).not.toHaveBeenCalled();
    });
  });
});
