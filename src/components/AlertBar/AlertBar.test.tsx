import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import React from 'react';
import { AlertBar } from './AlertBar';
import type { AlertBarIntent } from './AlertBar';

const IconeMock = (
  <svg data-testid="icone-mock" viewBox="0 0 16 16">
    <path d="M3 8l4 4 6-6" stroke="currentColor" />
  </svg>
);

describe('AlertBar', () => {
  describe('renderização', () => {
    it('renderiza a mensagem', () => {
      render(<AlertBar message="Manutenção programada" />);
      expect(screen.getByText('Manutenção programada')).toBeInTheDocument();
    });

    it('usa neutral por padrão', () => {
      render(<AlertBar message="Aviso" />);
      expect(screen.getByRole('status').className).toMatch(/neutral/);
    });

    it.each<AlertBarIntent>(['brand', 'neutral', 'informative', 'success', 'warning', 'error'])(
      'aplica a classe da intenção %s',
      (intent) => {
        render(<AlertBar intent={intent} message="Aviso" />);
        const el = screen.getByRole(intent === 'error' ? 'alert' : 'status');
        expect(el.className).toMatch(new RegExp(intent));
      },
    );

    it('repassa className e atributos nativos', () => {
      render(<AlertBar message="Aviso" className="extra" data-testid="barra" />);
      expect(screen.getByTestId('barra')).toHaveClass('extra');
    });
  });

  describe('acessibilidade', () => {
    it('usa role="alert" apenas em error', () => {
      render(<AlertBar intent="error" message="Falha" />);
      expect(screen.getByRole('alert')).toBeInTheDocument();
    });

    it.each<AlertBarIntent>(['brand', 'neutral', 'informative', 'success', 'warning'])(
      'usa role="status" em %s',
      (intent) => {
        render(<AlertBar intent={intent} message="Aviso" />);
        expect(screen.getByRole('status')).toBeInTheDocument();
        expect(screen.queryByRole('alert')).not.toBeInTheDocument();
      },
    );

    it('marca o ícone como decorativo', () => {
      render(<AlertBar message="Aviso" icon={IconeMock} />);
      expect(screen.getByTestId('icone-mock').closest('[aria-hidden="true"]')).toBeInTheDocument();
    });
  });

  describe('slots', () => {
    it('injeta o ReactNode do ícone', () => {
      render(<AlertBar message="Aviso" icon={IconeMock} />);
      expect(screen.getByTestId('icone-mock')).toBeInTheDocument();
    });

    it('não renderiza ícone quando omitido', () => {
      const { container } = render(<AlertBar message="Aviso" />);
      expect(container.querySelector('svg')).not.toBeInTheDocument();
    });

    it('renderiza a ação quando informada', () => {
      render(<AlertBar message="Aviso" action={<button type="button">Reenviar</button>} />);
      expect(screen.getByRole('button', { name: 'Reenviar' })).toBeInTheDocument();
    });

    it('não renderiza a ação quando omitida', () => {
      render(<AlertBar message="Aviso" />);
      expect(screen.queryByRole('button')).not.toBeInTheDocument();
    });
  });

  describe('botão de fechar', () => {
    it('não renderiza o botão sem onClose', () => {
      render(<AlertBar message="Aviso" />);
      expect(screen.queryByRole('button', { name: 'Fechar' })).not.toBeInTheDocument();
    });

    it('chama onClose ao clicar no botão', async () => {
      const onClose = vi.fn();
      render(<AlertBar message="Aviso" onClose={onClose} />);
      await userEvent.click(screen.getByRole('button', { name: 'Fechar' }));
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('aceita rótulo acessível personalizado', () => {
      render(<AlertBar message="Aviso" onClose={() => {}} closeLabel="Dispensar aviso" />);
      expect(screen.getByRole('button', { name: 'Dispensar aviso' })).toBeInTheDocument();
    });
  });
});
