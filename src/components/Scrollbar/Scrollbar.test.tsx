import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Scrollbar } from './Scrollbar';

describe('Scrollbar', () => {
  describe('Renderização básica', () => {
    it('renderiza os filhos', () => {
      render(
        <Scrollbar aria-label="Lista de pedidos">
          <p>Conteúdo longo</p>
        </Scrollbar>,
      );
      expect(screen.getByText('Conteúdo longo')).toBeInTheDocument();
    });

    it('renderiza sem filhos', () => {
      render(<Scrollbar aria-label="Vazia" />);
      expect(screen.getByRole('region', { name: 'Vazia' })).toBeInTheDocument();
    });

    it('repassa atributos nativos e aplica className', () => {
      render(<Scrollbar aria-label="Área" id="area" className="custom" />);
      const region = screen.getByRole('region', { name: 'Área' });
      expect(region).toHaveAttribute('id', 'area');
      expect(region).toHaveClass('custom');
    });
  });

  describe('Orientações', () => {
    it('usa vertical por padrão', () => {
      render(<Scrollbar aria-label="Área" />);
      expect(screen.getByRole('region')).toHaveClass('vertical');
    });

    it.each(['vertical', 'horizontal', 'both'] as const)('aplica a orientação %s', (orientation) => {
      render(<Scrollbar aria-label="Área" orientation={orientation} />);
      expect(screen.getByRole('region')).toHaveClass(orientation);
    });
  });

  describe('Atributos ARIA e teclado', () => {
    it('expõe role region com aria-label', () => {
      render(<Scrollbar aria-label="Histórico" />);
      expect(screen.getByRole('region', { name: 'Histórico' })).toBeInTheDocument();
    });

    it('é focável por teclado (tabIndex 0)', () => {
      render(<Scrollbar aria-label="Área" />);
      const region = screen.getByRole('region');
      expect(region).toHaveAttribute('tabindex', '0');
      region.focus();
      expect(region).toHaveFocus();
    });
  });
});
