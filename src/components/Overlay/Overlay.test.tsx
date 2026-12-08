import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Overlay } from './Overlay';

const getLayer = (container: HTMLElement) =>
  container.querySelector<HTMLElement>('[aria-hidden="true"]') as HTMLElement;

describe('Overlay', () => {
  describe('Renderização básica', () => {
    it('renderiza sem filhos', () => {
      const { container } = render(<Overlay data-testid="overlay" />);
      expect(screen.getByTestId('overlay')).toBeInTheDocument();
      expect(getLayer(container)).toBeInTheDocument();
    });

    it('renderiza os filhos', () => {
      render(
        <Overlay>
          <div>Painel</div>
        </Overlay>,
      );
      expect(screen.getByText('Painel')).toBeInTheDocument();
    });

    it('repassa atributos nativos ao contêiner', () => {
      render(<Overlay data-testid="overlay" id="fundo" />);
      expect(screen.getByTestId('overlay')).toHaveAttribute('id', 'fundo');
    });

    it('aplica className customizado', () => {
      render(<Overlay data-testid="overlay" className="custom" />);
      expect(screen.getByTestId('overlay')).toHaveClass('custom');
    });
  });

  describe('Clique', () => {
    it('chama onClick ao clicar na camada de fundo', async () => {
      const onClick = vi.fn();
      const { container } = render(
        <Overlay onClick={onClick}>
          <button>Painel</button>
        </Overlay>,
      );
      await userEvent.click(getLayer(container));
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('não chama onClick ao clicar nos filhos', async () => {
      const onClick = vi.fn();
      render(
        <Overlay onClick={onClick}>
          <button>Painel</button>
        </Overlay>,
      );
      await userEvent.click(screen.getByRole('button', { name: 'Painel' }));
      expect(onClick).not.toHaveBeenCalled();
    });
  });

  describe('Atributos ARIA', () => {
    it('marca a camada como aria-hidden', () => {
      const { container } = render(<Overlay />);
      expect(getLayer(container)).toHaveAttribute('aria-hidden', 'true');
    });

    it('não aplica aria-hidden aos filhos nem ao contêiner', () => {
      render(
        <Overlay data-testid="overlay">
          <button>Painel</button>
        </Overlay>,
      );
      expect(screen.getByTestId('overlay')).not.toHaveAttribute('aria-hidden');
      expect(screen.getByRole('button', { name: 'Painel' })).toBeVisible();
      expect(screen.getByRole('button', { name: 'Painel' }).closest('[aria-hidden="true"]')).toBeNull();
    });
  });
});
