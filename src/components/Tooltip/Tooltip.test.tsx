import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, act, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Tooltip } from './Tooltip';

describe('Tooltip', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  describe('Renderização básica', () => {
    it('renderiza o gatilho e esconde o balão por padrão', () => {
      render(
        <Tooltip content="Ajuda">
          <button>Gatilho</button>
        </Tooltip>,
      );
      expect(screen.getByRole('button', { name: 'Gatilho' })).toBeInTheDocument();
      expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    });

    it('aplica className no wrapper', () => {
      const { container } = render(
        <Tooltip content="Ajuda" className="extra">
          <button>Gatilho</button>
        </Tooltip>,
      );
      expect(container.firstElementChild).toHaveClass('extra');
    });

    it('permite gatilho em texto, tornando o wrapper focável', () => {
      render(<Tooltip content="Ajuda">Termo</Tooltip>);
      expect(screen.getByText('Termo')).toHaveAttribute('tabindex', '0');
    });
  });

  describe('Interação', () => {
    it('abre no hover e fecha ao sair', async () => {
      const user = userEvent.setup();
      render(
        <Tooltip content="Ajuda">
          <button>Gatilho</button>
        </Tooltip>,
      );
      await user.hover(screen.getByRole('button'));
      expect(screen.getByRole('tooltip')).toHaveTextContent('Ajuda');
      await user.unhover(screen.getByRole('button'));
      expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    });

    it('abre no foco e fecha no blur', async () => {
      const user = userEvent.setup();
      render(
        <Tooltip content="Ajuda">
          <button>Gatilho</button>
        </Tooltip>,
      );
      await user.tab();
      expect(screen.getByRole('tooltip')).toBeInTheDocument();
      await user.tab();
      expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    });

    it('fecha com Escape', async () => {
      const user = userEvent.setup();
      render(
        <Tooltip content="Ajuda">
          <button>Gatilho</button>
        </Tooltip>,
      );
      await user.tab();
      expect(screen.getByRole('tooltip')).toBeInTheDocument();
      await user.keyboard('{Escape}');
      expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    });
  });

  describe('Atributos ARIA', () => {
    it('liga o gatilho ao balão por aria-describedby', async () => {
      const user = userEvent.setup();
      render(
        <Tooltip content="Ajuda" id="dica">
          <button>Gatilho</button>
        </Tooltip>,
      );
      await user.hover(screen.getByRole('button'));
      const tooltip = screen.getByRole('tooltip');
      expect(tooltip).toHaveAttribute('id', 'dica');
      expect(screen.getByRole('button')).toHaveAttribute('aria-describedby', 'dica');
    });

    it('preserva aria-describedby existente do filho', () => {
      render(
        <Tooltip content="Ajuda" id="dica" open>
          <button aria-describedby="outro">Gatilho</button>
        </Tooltip>,
      );
      expect(screen.getByRole('button')).toHaveAttribute('aria-describedby', 'outro dica');
    });

    it('gera id estável por padrão', () => {
      render(
        <Tooltip content="Ajuda" open>
          <button>Gatilho</button>
        </Tooltip>,
      );
      const id = screen.getByRole('tooltip').id;
      expect(id).not.toBe('');
      expect(screen.getByRole('button')).toHaveAttribute('aria-describedby', id);
    });
  });

  describe('Controlado e não controlado', () => {
    it('respeita defaultOpen', () => {
      render(
        <Tooltip content="Ajuda" defaultOpen>
          <button>Gatilho</button>
        </Tooltip>,
      );
      expect(screen.getByRole('tooltip')).toBeInTheDocument();
    });

    it('modo controlado não muda sozinho e notifica onOpenChange', async () => {
      const user = userEvent.setup();
      const onOpenChange = vi.fn();
      render(
        <Tooltip content="Ajuda" open={false} onOpenChange={onOpenChange}>
          <button>Gatilho</button>
        </Tooltip>,
      );
      await user.hover(screen.getByRole('button'));
      expect(onOpenChange).toHaveBeenCalledWith(true);
      expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    });

    it('modo controlado aberto mostra o balão', () => {
      render(
        <Tooltip content="Ajuda" open>
          <button>Gatilho</button>
        </Tooltip>,
      );
      expect(screen.getByRole('tooltip')).toBeInTheDocument();
    });
  });

  describe('Posições', () => {
    it.each(['top', 'bottom', 'left', 'right'] as const)('aplica a classe de %s', (placement) => {
      render(
        <Tooltip content="Ajuda" placement={placement} open>
          <button>Gatilho</button>
        </Tooltip>,
      );
      expect(screen.getByRole('tooltip').className).toContain(placement);
    });

    it('usa top por padrão', () => {
      render(
        <Tooltip content="Ajuda" open>
          <button>Gatilho</button>
        </Tooltip>,
      );
      expect(screen.getByRole('tooltip').className).toContain('top');
    });
  });

  describe('Delay', () => {
    it('só abre após o atraso', () => {
      vi.useFakeTimers();
      render(
        <Tooltip content="Ajuda" delay={300}>
          <button>Gatilho</button>
        </Tooltip>,
      );
      fireEvent.mouseEnter(screen.getByRole('button').parentElement as HTMLElement);
      expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
      act(() => {
        vi.advanceTimersByTime(300);
      });
      expect(screen.getByRole('tooltip')).toBeInTheDocument();
    });

    it('cancela a abertura se sair antes do atraso', () => {
      vi.useFakeTimers();
      render(
        <Tooltip content="Ajuda" delay={300}>
          <button>Gatilho</button>
        </Tooltip>,
      );
      const wrapper = screen.getByRole('button').parentElement as HTMLElement;
      fireEvent.mouseEnter(wrapper);
      fireEvent.mouseLeave(wrapper);
      act(() => {
        vi.advanceTimersByTime(500);
      });
      expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    });
  });
});
