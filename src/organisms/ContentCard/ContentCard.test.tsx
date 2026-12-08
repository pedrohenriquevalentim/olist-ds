import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ContentCard } from './ContentCard';
import { Button } from '../../components/Button';

describe('ContentCard', () => {
  describe('Renderização básica', () => {
    it('renderiza título, descrição e corpo', () => {
      render(
        <ContentCard title="Resumo" description="Últimos 30 dias">
          <span>Conteúdo do corpo</span>
        </ContentCard>,
      );
      expect(screen.getByRole('heading', { name: 'Resumo' })).toBeInTheDocument();
      expect(screen.getByText('Últimos 30 dias')).toBeInTheDocument();
      expect(screen.getByText('Conteúdo do corpo')).toBeInTheDocument();
    });

    it('usa h3 por padrão e aceita titleAs', () => {
      const { rerender } = render(<ContentCard title="Resumo" />);
      expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument();
      rerender(<ContentCard title="Resumo" titleAs="h2" />);
      expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
    });

    it('aplica className e atributos nativos', () => {
      render(<ContentCard title="Resumo" className="custom" data-testid="card" />);
      expect(screen.getByTestId('card')).toHaveClass('custom');
    });

    it('não exibe cabeçalho sem título, descrição ou ação', () => {
      render(<ContentCard>Corpo</ContentCard>);
      expect(screen.queryByRole('heading')).not.toBeInTheDocument();
    });
  });

  describe('Slots', () => {
    it('injeta mídia, ação e rodapé como ReactNode', () => {
      render(
        <ContentCard
          title="Resumo"
          media={<img alt="Capa" src="x.png" />}
          action={<button type="button">Mais</button>}
          footer={<Button size="small" label="Salvar" />}
        />,
      );
      expect(screen.getByAltText('Capa')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Mais' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Salvar' })).toBeInTheDocument();
    });

    it('exibe o divisor só quando showDivider e há rodapé', () => {
      const { container, rerender } = render(<ContentCard footer="Rodapé" />);
      expect(container.querySelector('hr')).not.toBeInTheDocument();
      rerender(<ContentCard footer="Rodapé" showDivider />);
      expect(container.querySelector('hr')).toBeInTheDocument();
    });
  });

  describe('Variantes', () => {
    it.each(['padrao', 'sutil', 'destaque'] as const)('aceita a superfície %s', (surface) => {
      render(<ContentCard title="Resumo" surface={surface} data-testid="card" />);
      expect(screen.getByTestId('card')).toBeInTheDocument();
    });

    it.each(['vertical', 'horizontal', 'horizontal-invertido'] as const)('aceita o layout %s', (layout) => {
      render(<ContentCard title="Resumo" layout={layout} data-testid="card" />);
      expect(screen.getByTestId('card')).toBeInTheDocument();
    });

    it.each(['none', 'compact', 'default', 'comfortable'] as const)('aceita o padding %s', (padding) => {
      render(<ContentCard title="Resumo" padding={padding} data-testid="card" />);
      expect(screen.getByTestId('card')).toBeInTheDocument();
    });

    it('aplica classes diferentes para cada padding', () => {
      const classes = (['none', 'compact', 'default', 'comfortable'] as const).map((padding) => {
        const { container, unmount } = render(<ContentCard title="Resumo" padding={padding} />);
        const value = (container.firstChild as HTMLElement).className;
        unmount();
        return value;
      });
      expect(new Set(classes).size).toBe(4);
    });
  });

  describe('Interação e ARIA', () => {
    it('não é interativo por padrão', () => {
      render(<ContentCard title="Resumo" data-testid="card" />);
      expect(screen.getByTestId('card')).not.toHaveAttribute('tabindex');
      expect(screen.queryByRole('button')).not.toBeInTheDocument();
    });

    it('com onClick vira botão focável e dispara por clique, Enter e Espaço', async () => {
      const onClick = vi.fn();
      render(<ContentCard title="Resumo" onClick={onClick} />);
      const card = screen.getByRole('button');
      expect(card).toHaveAttribute('tabindex', '0');
      await userEvent.click(card);
      card.focus();
      await userEvent.keyboard('{Enter}');
      await userEvent.keyboard(' ');
      expect(onClick).toHaveBeenCalledTimes(3);
    });

    it('selecionável usa role radio com aria-checked', () => {
      const { rerender } = render(<ContentCard title="Plano" selectable="radio" selected={false} />);
      expect(screen.getByRole('radio')).toHaveAttribute('aria-checked', 'false');
      rerender(<ContentCard title="Plano" selectable="radio" selected />);
      expect(screen.getByRole('radio')).toHaveAttribute('aria-checked', 'true');
    });

    it('selecionável aceita role checkbox', () => {
      render(<ContentCard title="Plano" selectable="checkbox" selected />);
      expect(screen.getByRole('checkbox')).toBeChecked();
    });

    it('desabilitado usa aria-disabled, sai da ordem de foco e ignora clique', async () => {
      const onClick = vi.fn();
      render(<ContentCard title="Resumo" onClick={onClick} disabled />);
      const card = screen.getByRole('button');
      expect(card).toHaveAttribute('aria-disabled', 'true');
      expect(card).toHaveAttribute('tabindex', '-1');
      await userEvent.click(card);
      expect(onClick).not.toHaveBeenCalled();
    });

    it('Enter em um controle interno não dispara o clique do card', async () => {
      const onClick = vi.fn();
      render(<ContentCard title="Resumo" onClick={onClick} footer={<Button size="small" label="Interno" />} />);
      screen.getByRole('button', { name: 'Interno' }).focus();
      await userEvent.keyboard('{Enter}');
      expect(onClick).toHaveBeenCalledTimes(1);
    });
  });
});
