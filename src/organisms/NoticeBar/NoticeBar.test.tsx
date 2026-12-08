import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NoticeBar } from './NoticeBar';
import { Button } from '../../components/Button';
import { Link } from '../../components/Link';

describe('NoticeBar', () => {
  describe('Renderização básica', () => {
    it('renderiza a mensagem', () => {
      render(<NoticeBar message="Manutenção programada" />);
      expect(screen.getByText('Manutenção programada')).toBeInTheDocument();
    });

    it('aplica className e repassa atributos nativos', () => {
      render(<NoticeBar message="Aviso" className="custom" data-testid="aviso" />);
      expect(screen.getByTestId('aviso')).toHaveClass('custom');
    });
  });

  describe('Intenções e ARIA', () => {
    it.each(['brand', 'informative', 'neutral', 'success', 'warning'] as const)(
      'usa role status em %s',
      (intent) => {
        render(<NoticeBar intent={intent} message="Aviso" />);
        expect(screen.getByRole('status')).toBeInTheDocument();
      },
    );

    it('usa role alert em error', () => {
      render(<NoticeBar intent="error" message="Falha" />);
      expect(screen.getByRole('alert')).toBeInTheDocument();
    });
  });

  describe('Ação', () => {
    it('renderiza um Link no slot de ação', () => {
      render(<NoticeBar message="Aviso" action={<Link href="#mais">Saiba mais</Link>} />);
      expect(screen.getByRole('link', { name: 'Saiba mais' })).toBeInTheDocument();
    });

    it('renderiza um Button no slot de ação e dispara o clique', async () => {
      const onClick = vi.fn();
      render(<NoticeBar message="Aviso" action={<Button size="small" label="Resolver" onClick={onClick} />} />);
      await userEvent.click(screen.getByRole('button', { name: 'Resolver' }));
      expect(onClick).toHaveBeenCalledTimes(1);
    });
  });

  describe('Dispensar', () => {
    it('não exibe o botão sem onDismiss', () => {
      render(<NoticeBar message="Aviso" />);
      expect(screen.queryByRole('button')).not.toBeInTheDocument();
    });

    it('exibe o botão com o rótulo padrão e chama onDismiss', async () => {
      const onDismiss = vi.fn();
      render(<NoticeBar message="Aviso" onDismiss={onDismiss} />);
      await userEvent.click(screen.getByRole('button', { name: 'Dispensar aviso' }));
      expect(onDismiss).toHaveBeenCalledTimes(1);
    });

    it('aceita rótulo acessível personalizado', () => {
      render(<NoticeBar message="Aviso" onDismiss={() => {}} dismissLabel="Fechar aviso" />);
      expect(screen.getByRole('button', { name: 'Fechar aviso' })).toBeInTheDocument();
    });
  });

  describe('Ícone', () => {
    it('injeta o ReactNode do ícone', () => {
      render(<NoticeBar message="Aviso" icon={<svg data-testid="icone" />} />);
      expect(screen.getByTestId('icone')).toBeInTheDocument();
    });
  });
});
