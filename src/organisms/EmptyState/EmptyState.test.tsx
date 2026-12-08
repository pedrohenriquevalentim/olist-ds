import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { EmptyState } from './EmptyState';
import { Button } from '../../components/Button';

describe('EmptyState', () => {
  describe('Renderização básica', () => {
    it('renderiza título e descrição', () => {
      render(<EmptyState title="Você ainda não tem registros" description="Eles aparecem aqui." />);
      expect(screen.getByRole('heading', { name: 'Você ainda não tem registros' })).toBeInTheDocument();
      expect(screen.getByText('Eles aparecem aqui.')).toBeInTheDocument();
    });

    it('usa h3 por padrão e aceita titleAs', () => {
      const { rerender } = render(<EmptyState title="Título" />);
      expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument();
      rerender(<EmptyState title="Título" titleAs="h2" />);
      expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
    });

    it('aplica className e atributos nativos', () => {
      render(<EmptyState title="Título" className="custom" data-testid="estado" />);
      expect(screen.getByTestId('estado')).toHaveClass('custom');
    });
  });

  describe('Tipos', () => {
    it.each(['vazio', 'sem-resultado', 'sem-permissao', 'sucesso'] as const)(
      'renderiza o ícone padrão em %s',
      (tipo) => {
        const { container } = render(<EmptyState tipo={tipo} title="Título" />);
        expect(container.querySelector('svg')).toBeInTheDocument();
      },
    );

    it('usa role alert no tipo erro', () => {
      render(<EmptyState tipo="erro" title="Não foi possível carregar" />);
      expect(screen.getByRole('alert')).toBeInTheDocument();
    });

    it('não define role nos demais tipos', () => {
      render(<EmptyState tipo="vazio" title="Título" />);
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });

    it('primeiro-uso exibe eyebrow e mídia', () => {
      render(
        <EmptyState
          tipo="primeiro-uso"
          eyebrow="Primeiros passos"
          title="Comece por aqui"
          media={<img alt="Ilustração" src="x.png" />}
        />,
      );
      expect(screen.getByText('Primeiros passos')).toBeInTheDocument();
      expect(screen.getByAltText('Ilustração')).toBeInTheDocument();
    });

    it('eyebrow só aparece em primeiro-uso', () => {
      render(<EmptyState tipo="vazio" eyebrow="Primeiros passos" title="Título" />);
      expect(screen.queryByText('Primeiros passos')).not.toBeInTheDocument();
    });

    it('educativo renderiza os cards em children', () => {
      render(
        <EmptyState tipo="educativo" title="Veja o que você pode fazer">
          <div>Card de apoio</div>
        </EmptyState>,
      );
      expect(screen.getByText('Card de apoio')).toBeInTheDocument();
    });
  });

  describe('Slots', () => {
    it('injeta o ReactNode do ícone no lugar do padrão', () => {
      render(<EmptyState title="Título" icon={<svg data-testid="icone" />} />);
      expect(screen.getByTestId('icone')).toBeInTheDocument();
    });

    it('esconde o ícone da árvore de acessibilidade', () => {
      const { container } = render(<EmptyState title="Título" />);
      expect(container.querySelector('[aria-hidden="true"]')).toBeInTheDocument();
    });

    it('renderiza as ações', () => {
      render(<EmptyState title="Título" actions={<Button size="small" label="Criar registro" />} />);
      expect(screen.getByRole('button', { name: 'Criar registro' })).toBeInTheDocument();
    });
  });
});
