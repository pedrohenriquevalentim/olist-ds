import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Badge } from './Badge';
import type { BadgeProps } from './Badge';

const IconMock = (
  <svg data-testid="icone-custom" viewBox="0 0 16 16" fill="none">
    <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

const tagIntents = ['brand', 'accent', 'informative', 'neutral'] as const;
const statusIntents = ['success', 'error', 'warning', 'brand', 'informative', 'neutral'] as const;

describe('Badge', () => {
  describe('Renderização básica', () => {
    it('renderiza o texto e um <span> não interativo', () => {
      render(<Badge type="tag" intent="brand">Novo</Badge>);
      const el = screen.getByText('Novo').closest('span[data-type]') as HTMLElement;
      expect(el.tagName).toBe('SPAN');
      expect(el).not.toHaveAttribute('tabindex');
      expect(el).not.toHaveAttribute('role');
      expect(el).not.toHaveAttribute('aria-pressed');
    });

    it('aplica className externo sem remover as classes do componente', () => {
      render(<Badge type="tag" intent="brand" className="minha-classe">Novo</Badge>);
      const el = screen.getByText('Novo').closest('span[data-type]') as HTMLElement;
      expect(el.classList.contains('minha-classe')).toBe(true);
      expect(el.classList.contains('badge')).toBe(true);
    });

    it('repassa atributos nativos', () => {
      render(<Badge type="tag" intent="brand" data-testid="b" title="Dica">Novo</Badge>);
      expect(screen.getByTestId('b')).toHaveAttribute('title', 'Dica');
    });
  });

  describe('Tag', () => {
    it.each(tagIntents)('renderiza tag com intent %s', (intent) => {
      render(<Badge type="tag" intent={intent}>Texto</Badge>);
      const el = screen.getByText('Texto').closest('span[data-type]') as HTMLElement;
      expect(el).toHaveAttribute('data-type', 'tag');
      expect(el).toHaveAttribute('data-intent', intent);
      expect(el.classList.contains('tag')).toBe(true);
      expect(el.classList.contains(intent)).toBe(true);
    });
  });

  describe('Status', () => {
    it.each(statusIntents)('renderiza status com intent %s', (intent) => {
      render(<Badge type="status" intent={intent}>Texto</Badge>);
      const el = screen.getByText('Texto').closest('span[data-type]') as HTMLElement;
      expect(el).toHaveAttribute('data-type', 'status');
      expect(el).toHaveAttribute('data-intent', intent);
      expect(el.classList.contains('status')).toBe(true);
      expect(el.classList.contains(intent)).toBe(true);
    });
  });

  describe('Ícone', () => {
    it.each([...tagIntents.map((i) => ['tag', i] as const), ...statusIntents.map((i) => ['status', i] as const)])(
      'renderiza o ícone padrão em %s/%s',
      (type, intent) => {
        const { container } = render(
          <Badge {...({ type, intent } as BadgeProps)}>Texto</Badge>,
        );
        expect(container.querySelector('svg')).toBeInTheDocument();
      },
    );

    it('renderiza ReactNode customizado no lugar do padrão', () => {
      const { container } = render(
        <Badge type="status" intent="success" icon={IconMock}>Texto</Badge>,
      );
      expect(screen.getByTestId('icone-custom')).toBeInTheDocument();
      expect(container.querySelectorAll('svg')).toHaveLength(1);
    });

    it('marca o ícone com aria-hidden', () => {
      render(<Badge type="tag" intent="brand" icon={IconMock}>Texto</Badge>);
      expect(screen.getByTestId('icone-custom').parentElement).toHaveAttribute('aria-hidden', 'true');
    });

    it('mantém o texto acessível sem depender do ícone', () => {
      render(<Badge type="status" intent="error">Recusado</Badge>);
      expect(screen.getByText('Recusado')).not.toHaveAttribute('aria-hidden');
    });
  });

  describe('Tipos da união discriminada', () => {
    it('rejeita combinações inválidas de type e intent', () => {
      // @ts-expect-error tag não aceita intent "success"
      const a = <Badge type="tag" intent="success">x</Badge>;
      // @ts-expect-error tag não aceita intent "error"
      const b = <Badge type="tag" intent="error">x</Badge>;
      // @ts-expect-error status não aceita intent "accent"
      const c = <Badge type="status" intent="accent">x</Badge>;
      // @ts-expect-error type obrigatório
      const d = <Badge intent="brand">x</Badge>;
      expect([a, b, c, d]).toHaveLength(4);
    });
  });
});
