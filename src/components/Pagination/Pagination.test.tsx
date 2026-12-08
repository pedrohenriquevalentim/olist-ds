import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { Pagination, getPageItems } from './Pagination';

describe('getPageItems', () => {
  it('mostra todas as páginas quando pageCount <= 2s+5', () => {
    expect(getPageItems(1, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(getPageItems(3, 3)).toEqual([1, 2, 3]);
    expect(getPageItems(1, 9, 2)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  it('sem reticências à esquerda', () => {
    expect(getPageItems(1, 20)).toEqual([1, 2, 3, 4, 5, 'dots-right', 20]);
    expect(getPageItems(3, 20)).toEqual([1, 2, 3, 4, 5, 'dots-right', 20]);
    expect(getPageItems(1, 20, 2)).toEqual([1, 2, 3, 4, 5, 6, 7, 'dots-right', 20]);
  });

  it('sem reticências à direita', () => {
    expect(getPageItems(20, 20)).toEqual([1, 'dots-left', 16, 17, 18, 19, 20]);
    expect(getPageItems(18, 20)).toEqual([1, 'dots-left', 16, 17, 18, 19, 20]);
  });

  it('com reticências dos dois lados', () => {
    expect(getPageItems(9, 20)).toEqual([1, 'dots-left', 8, 9, 10, 'dots-right', 20]);
    expect(getPageItems(9, 20, 2)).toEqual([
      1, 'dots-left', 7, 8, 9, 10, 11, 'dots-right', 20,
    ]);
  });

  it('bordas: troca de modo entre reticências', () => {
    // página 5 de 20: leftSibling=4 (>3) mostra reticência à esquerda
    expect(getPageItems(5, 20)).toEqual([1, 'dots-left', 4, 5, 6, 'dots-right', 20]);
    // página 4 de 20: leftSibling=3, sem reticência à esquerda
    expect(getPageItems(4, 20)).toEqual([1, 2, 3, 4, 5, 'dots-right', 20]);
    // página 16 de 20: rightSibling=17 (<18) mostra reticência à direita
    expect(getPageItems(16, 20)).toEqual([1, 'dots-left', 15, 16, 17, 'dots-right', 20]);
    // página 17 de 20: rightSibling=18, sem reticência à direita
    expect(getPageItems(17, 20)).toEqual([1, 'dots-left', 16, 17, 18, 19, 20]);
  });

  it('pageCount mínimo acima do limite (2s+6)', () => {
    expect(getPageItems(1, 8)).toEqual([1, 2, 3, 4, 5, 'dots-right', 8]);
    expect(getPageItems(8, 8)).toEqual([1, 'dots-left', 4, 5, 6, 7, 8]);
    expect(getPageItems(5, 8)).toEqual([1, 'dots-left', 4, 5, 6, 7, 8]);
  });

  it('com siblingCount 0', () => {
    expect(getPageItems(9, 20, 0)).toEqual([1, 'dots-left', 9, 'dots-right', 20]);
  });

  it('limita página fora do intervalo e trata pageCount inválido', () => {
    expect(getPageItems(99, 20)).toEqual(getPageItems(20, 20));
    expect(getPageItems(-5, 20)).toEqual(getPageItems(1, 20));
    expect(getPageItems(1, 0)).toEqual([]);
  });

  it('nunca esconde uma única página atrás de reticências', () => {
    for (let total = 2; total <= 40; total++) {
      for (let p = 1; p <= total; p++) {
        const items = getPageItems(p, total);
        items.forEach((item, i) => {
          if (typeof item === 'string') {
            const gap = (items[i + 1] as number) - (items[i - 1] as number);
            expect(gap).toBeGreaterThan(2);
          }
        });
        expect(items).toContain(p);
        expect(items[0]).toBe(1);
        expect(items[items.length - 1]).toBe(total);
      }
    }
  });
});

describe('Pagination', () => {
  describe('renderização', () => {
    it('renderiza nav com aria-label padrão', () => {
      render(<Pagination page={1} pageCount={5} />);
      const nav = screen.getByRole('navigation', { name: 'Paginação' });
      expect(nav.tagName).toBe('NAV');
    });

    it('aceita aria-label customizado', () => {
      render(<Pagination page={1} pageCount={5} aria-label="Paginação de pedidos" />);
      expect(screen.getByRole('navigation', { name: 'Paginação de pedidos' })).toBeInTheDocument();
    });

    it('mostra o indicador com dois dígitos', () => {
      render(<Pagination page={9} pageCount={20} />);
      expect(screen.getByText('Página 09 de 20')).toBeInTheDocument();
    });

    it('oculta o indicador com showIndicator=false', () => {
      render(<Pagination page={9} pageCount={20} showIndicator={false} />);
      expect(screen.queryByText(/Página 09 de 20/)).not.toBeInTheDocument();
    });

    it('oculta o seletor com showPageSelect=false', () => {
      render(<Pagination page={1} pageCount={5} showPageSelect={false} />);
      expect(screen.queryByRole('combobox', { name: 'Escolher página' })).not.toBeInTheDocument();
    });

    it('mostra o seletor por padrão', () => {
      render(<Pagination page={1} pageCount={5} />);
      expect(screen.getByRole('combobox', { name: 'Escolher página' })).toBeInTheDocument();
    });

    it.each([1, 0, -3])('não renderiza nada com pageCount=%i', (pageCount) => {
      const { container } = render(<Pagination page={1} pageCount={pageCount} />);
      expect(container).toBeEmptyDOMElement();
    });

    it('renderiza reticências como aria-hidden e não interativas', () => {
      render(<Pagination page={9} pageCount={20} />);
      const dots = screen.getAllByText('…');
      expect(dots).toHaveLength(2);
      dots.forEach((d) => expect(d).toHaveAttribute('aria-hidden', 'true'));
      expect(screen.queryByRole('button', { name: '…' })).not.toBeInTheDocument();
    });

    it('mostra os números esperados para página 9 de 20', () => {
      render(<Pagination page={9} pageCount={20} />);
      ['1', '8', '9', '10', '20'].forEach((n) =>
        expect(screen.getByRole('button', { name: `Página ${n}` })).toBeInTheDocument(),
      );
      expect(screen.queryByRole('button', { name: 'Página 5' })).not.toBeInTheDocument();
    });
  });

  describe('acessibilidade', () => {
    it('marca a página atual com aria-current="page"', () => {
      render(<Pagination page={9} pageCount={20} />);
      expect(screen.getByRole('button', { name: 'Página 9' })).toHaveAttribute('aria-current', 'page');
      expect(screen.getByRole('button', { name: 'Página 8' })).not.toHaveAttribute('aria-current');
    });

    it('anterior fica disabled na primeira página', () => {
      render(<Pagination page={1} pageCount={5} />);
      expect(screen.getByRole('button', { name: 'Página anterior' })).toBeDisabled();
      expect(screen.getByRole('button', { name: 'Próxima página' })).toBeEnabled();
    });

    it('próximo fica disabled na última página', () => {
      render(<Pagination page={5} pageCount={5} />);
      expect(screen.getByRole('button', { name: 'Próxima página' })).toBeDisabled();
      expect(screen.getByRole('button', { name: 'Página anterior' })).toBeEnabled();
    });
  });

  describe('interação', () => {
    it('chama onPageChange com page-1 ao clicar em anterior', async () => {
      const onPageChange = vi.fn();
      render(<Pagination page={3} pageCount={5} onPageChange={onPageChange} />);
      await userEvent.click(screen.getByRole('button', { name: 'Página anterior' }));
      expect(onPageChange).toHaveBeenCalledWith(2);
    });

    it('chama onPageChange com page+1 ao clicar em próximo', async () => {
      const onPageChange = vi.fn();
      render(<Pagination page={3} pageCount={5} onPageChange={onPageChange} />);
      await userEvent.click(screen.getByRole('button', { name: 'Próxima página' }));
      expect(onPageChange).toHaveBeenCalledWith(4);
    });

    it('chama onPageChange ao clicar em um número', async () => {
      const onPageChange = vi.fn();
      render(<Pagination page={9} pageCount={20} onPageChange={onPageChange} />);
      await userEvent.click(screen.getByRole('button', { name: 'Página 20' }));
      expect(onPageChange).toHaveBeenCalledWith(20);
    });

    it('não chama onPageChange em botão disabled', async () => {
      const onPageChange = vi.fn();
      render(<Pagination page={1} pageCount={5} onPageChange={onPageChange} />);
      await userEvent.click(screen.getByRole('button', { name: 'Página anterior' }));
      expect(onPageChange).not.toHaveBeenCalled();
    });

    it('seletor lista 1..pageCount e chama onPageChange ao escolher', async () => {
      const onPageChange = vi.fn();
      render(<Pagination page={1} pageCount={12} onPageChange={onPageChange} />);
      await userEvent.click(screen.getByRole('combobox', { name: 'Escolher página' }));
      expect(screen.getAllByRole('option')).toHaveLength(12);
      await userEvent.click(screen.getByRole('option', { name: '7' }));
      expect(onPageChange).toHaveBeenCalledWith(7);
    });
  });

  describe('ícones (ReactNode)', () => {
    it('injeta previousIcon e nextIcon', () => {
      render(
        <Pagination
          page={3}
          pageCount={5}
          previousIcon={<svg data-testid="prev" />}
          nextIcon={<svg data-testid="next" />}
        />,
      );
      expect(screen.getByTestId('prev')).toBeInTheDocument();
      expect(screen.getByTestId('next')).toBeInTheDocument();
    });

    it('injeta chevronIcon no seletor', () => {
      render(<Pagination page={3} pageCount={5} chevronIcon={<svg data-testid="chev" />} />);
      expect(screen.getByTestId('chev')).toBeInTheDocument();
    });
  });

  it('repassa className e atributos nativos ao nav', () => {
    render(<Pagination page={1} pageCount={3} className="extra" data-testid="pg" />);
    expect(screen.getByTestId('pg')).toHaveClass('extra');
  });
});
