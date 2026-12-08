import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Link } from './Link';

const LeadIconMock = (
  <svg data-testid="lead-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const ActionIconMock = (
  <svg data-testid="action-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

describe('Link', () => {
  describe('Renderização básica', () => {
    it('renderiza um <a> com href e texto', () => {
      render(<Link href="/ajuda">Ajuda</Link>);
      const link = screen.getByRole('link', { name: 'Ajuda' });
      expect(link.tagName).toBe('A');
      expect(link).toHaveAttribute('href', '/ajuda');
    });

    it('aplica className externo sem remover classes do componente', () => {
      render(<Link href="/x" className="minha-classe">Link</Link>);
      const link = screen.getByRole('link');
      expect(link.classList.contains('minha-classe')).toBe(true);
      expect(link.classList.contains('link')).toBe(true);
    });

    it('repassa atributos nativos como target e rel', () => {
      render(<Link href="/x" target="_blank" rel="noreferrer">Externo</Link>);
      const link = screen.getByRole('link');
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noreferrer');
    });
  });

  describe('Variantes', () => {
    it('usa paragraph por padrão', () => {
      render(<Link href="/x">Link</Link>);
      expect(screen.getByRole('link').classList.contains('paragraph')).toBe(true);
    });

    it('aplica a variante description', () => {
      render(<Link href="/x" variant="description">Link</Link>);
      const link = screen.getByRole('link');
      expect(link.classList.contains('description')).toBe(true);
      expect(link.classList.contains('paragraph')).toBe(false);
    });

    it('aplica intent danger', () => {
      render(<Link href="/x" intent="danger">Excluir conta</Link>);
      expect(screen.getByRole('link').classList.contains('danger')).toBe(true);
    });

    it('não aplica danger por padrão', () => {
      render(<Link href="/x">Link</Link>);
      expect(screen.getByRole('link').classList.contains('danger')).toBe(false);
    });
  });

  describe('Desabilitado', () => {
    it('usa aria-disabled, remove href e tira do foco', () => {
      render(<Link href="/x" disabled>Indisponível</Link>);
      const link = screen.getByText('Indisponível').closest('a') as HTMLAnchorElement;
      expect(link).toHaveAttribute('aria-disabled', 'true');
      expect(link).not.toHaveAttribute('href');
      expect(link).toHaveAttribute('tabindex', '-1');
      expect(link.classList.contains('disabled')).toBe(true);
    });

    it('não define aria-disabled quando habilitado', () => {
      render(<Link href="/x">Link</Link>);
      expect(screen.getByRole('link')).not.toHaveAttribute('aria-disabled');
    });
  });

  describe('Ícones (ReactNode)', () => {
    it('renderiza leadIcon e actionIcon', () => {
      render(
        <Link href="/x" leadIcon={LeadIconMock} actionIcon={ActionIconMock}>Link</Link>,
      );
      expect(screen.getByTestId('lead-icon')).toBeInTheDocument();
      expect(screen.getByTestId('action-icon')).toBeInTheDocument();
    });

    it('não renderiza wrappers sem ícones', () => {
      render(<Link href="/x">Link</Link>);
      expect(screen.queryByTestId('lead-icon')).not.toBeInTheDocument();
      expect(screen.queryByTestId('action-icon')).not.toBeInTheDocument();
      expect(screen.getByRole('link').querySelector('[aria-hidden="true"]')).toBeNull();
    });

    it('esconde os ícones de leitores de tela', () => {
      render(<Link href="/x" actionIcon={ActionIconMock}>Link</Link>);
      expect(screen.getByTestId('action-icon').closest('span')).toHaveAttribute('aria-hidden', 'true');
    });
  });

  describe('Atributos ARIA', () => {
    it('respeita aria-label customizado', () => {
      render(<Link href="/x" aria-label="Abrir central de ajuda">Ajuda</Link>);
      expect(screen.getByRole('link', { name: 'Abrir central de ajuda' })).toBeInTheDocument();
    });

    it('desabilitado não é exposto como link navegável (sem href)', () => {
      render(<Link href="/x" disabled>Link</Link>);
      expect(screen.queryByRole('link')).not.toBeInTheDocument();
    });
  });

  describe('Navegação por teclado', () => {
    it('recebe foco via Tab quando habilitado', async () => {
      const user = userEvent.setup();
      render(<Link href="/x">Link</Link>);
      await user.tab();
      expect(screen.getByRole('link')).toHaveFocus();
    });

    it('não recebe foco via Tab quando desabilitado', async () => {
      const user = userEvent.setup();
      render(<Link href="/x" disabled>Link</Link>);
      await user.tab();
      expect(screen.getByText('Link').closest('a')).not.toHaveFocus();
    });
  });
});
