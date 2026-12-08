import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Breadcrumb } from './Breadcrumb';

const HomeIconMock = (
  <svg data-testid="home-icon" viewBox="0 0 16 16" fill="none">
    <path d="M2 8l6-5 6 5v5H2z" stroke="currentColor" />
  </svg>
);

const niveis = [
  { label: 'Produtos', href: '/produtos' },
  { label: 'Categorias', href: '/produtos/categorias' },
  { label: 'Calçados' },
];

describe('Breadcrumb', () => {
  describe('Renderização básica', () => {
    it.each([1, 2, 3, 4, 5])('renderiza %i nível(is)', (quantidade) => {
      const items = Array.from({ length: quantidade }, (_, i) => ({
        label: `Nível ${i + 1}`,
        href: `/n${i + 1}`,
      }));
      render(<Breadcrumb items={items} />);
      expect(screen.getAllByRole('listitem')).toHaveLength(quantidade);
    });

    it('usa estrutura nav > ol > li', () => {
      render(<Breadcrumb items={niveis} />);
      const nav = screen.getByRole('navigation');
      expect(nav.tagName).toBe('NAV');
      expect(screen.getByRole('list').tagName).toBe('OL');
    });

    it('aplica className externo e repassa atributos nativos', () => {
      render(<Breadcrumb items={niveis} className="minha-classe" data-testid="bc" />);
      const nav = screen.getByTestId('bc');
      expect(nav.classList.contains('minha-classe')).toBe(true);
      expect(nav.classList.contains('breadcrumb')).toBe(true);
    });
  });

  describe('Acessibilidade', () => {
    it('usa aria-label padrão "Você está aqui"', () => {
      render(<Breadcrumb items={niveis} />);
      expect(screen.getByRole('navigation', { name: 'Você está aqui' })).toBeInTheDocument();
    });

    it('permite sobrescrever o aria-label', () => {
      render(<Breadcrumb items={niveis} aria-label="Trilha de navegação" />);
      expect(screen.getByRole('navigation', { name: 'Trilha de navegação' })).toBeInTheDocument();
    });

    it('marca somente o último item com aria-current="page"', () => {
      render(<Breadcrumb items={niveis} />);
      const atual = screen.getByText('Calçados');
      expect(atual).toHaveAttribute('aria-current', 'page');
      expect(document.querySelectorAll('[aria-current="page"]')).toHaveLength(1);
    });

    it('esconde os separadores dos leitores de tela', () => {
      render(<Breadcrumb items={niveis} />);
      const separadores = screen.getAllByTestId('breadcrumb-separator');
      expect(separadores).toHaveLength(2);
      separadores.forEach((s) => expect(s).toHaveAttribute('aria-hidden', 'true'));
    });
  });

  describe('Links e página atual', () => {
    it('renderiza níveis anteriores como <a> com href', () => {
      render(<Breadcrumb items={niveis} />);
      expect(screen.getAllByRole('link')).toHaveLength(2);
      expect(screen.getByRole('link', { name: 'Produtos' })).toHaveAttribute('href', '/produtos');
      expect(screen.getByRole('link', { name: 'Categorias' })).toHaveAttribute(
        'href',
        '/produtos/categorias'
      );
    });

    it('não torna a página atual clicável, mesmo com href', () => {
      render(<Breadcrumb items={[{ label: 'Início', href: '/' }, { label: 'Atual', href: '/atual' }]} />);
      const atual = screen.getByText('Atual');
      expect(atual.tagName).toBe('SPAN');
      expect(screen.queryByRole('link', { name: 'Atual' })).not.toBeInTheDocument();
    });

    it('dispara onClick em nível anterior', async () => {
      const onClick = vi.fn();
      render(<Breadcrumb items={[{ label: 'Produtos', onClick }, { label: 'Atual' }]} />);
      await userEvent.click(screen.getByRole('link', { name: 'Produtos' }));
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('permite ativar com Enter nível que só tem onClick', async () => {
      const onClick = vi.fn();
      render(<Breadcrumb items={[{ label: 'Produtos', onClick }, { label: 'Atual' }]} />);
      await userEvent.tab();
      await userEvent.keyboard('{Enter}');
      expect(onClick).toHaveBeenCalled();
    });

    it('um único nível exibe apenas a página atual, sem separador', () => {
      render(<Breadcrumb items={[{ label: 'Atual' }]} />);
      expect(screen.queryAllByRole('link')).toHaveLength(0);
      expect(screen.queryAllByTestId('breadcrumb-separator')).toHaveLength(0);
    });
  });

  describe('Item inicial (home)', () => {
    it('não renderiza home sem homeIcon', () => {
      render(<Breadcrumb items={niveis} />);
      expect(screen.queryByTestId('home-icon')).not.toBeInTheDocument();
    });

    it('injeta o ReactNode do homeIcon', () => {
      render(<Breadcrumb items={niveis} homeIcon={HomeIconMock} homeHref="/" />);
      expect(screen.getByTestId('home-icon')).toBeInTheDocument();
    });

    it('renderiza home como link com href e nome acessível', () => {
      render(<Breadcrumb items={niveis} homeIcon={HomeIconMock} homeHref="/" />);
      const home = screen.getByRole('link', { name: 'Início' });
      expect(home).toHaveAttribute('href', '/');
    });

    it('permite trocar o nome acessível da home', () => {
      render(<Breadcrumb items={niveis} homeIcon={HomeIconMock} homeHref="/" homeLabel="Página inicial" />);
      expect(screen.getByRole('link', { name: 'Página inicial' })).toBeInTheDocument();
    });

    it('adiciona um item e um separador à trilha', () => {
      render(<Breadcrumb items={niveis} homeIcon={HomeIconMock} homeHref="/" />);
      expect(screen.getAllByRole('listitem')).toHaveLength(4);
      expect(screen.getAllByTestId('breadcrumb-separator')).toHaveLength(3);
    });
  });
});
