import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Toggle } from './Toggle';

describe('Toggle', () => {
  describe('Renderização básica', () => {
    it('renderiza o input com role switch', () => {
      render(<Toggle aria-label="Notificações" />);
      expect(screen.getByRole('switch')).toBeInTheDocument();
    });

    it('renderiza o texto do label e o associa ao input', () => {
      render(<Toggle label="Notificações" />);
      expect(screen.getByRole('switch', { name: 'Notificações' })).toBeInTheDocument();
    });

    it('não renderiza texto de label quando omitido', () => {
      const { container } = render(<Toggle aria-label="Modo" />);
      expect(container.querySelector('[class*="labelText"]')).toBeNull();
    });

    it('repassa atributos nativos ao input', () => {
      render(<Toggle aria-label="Modo" name="modo" data-testid="t" />);
      expect(screen.getByTestId('t').getAttribute('name')).toBe('modo');
    });

    it('aplica className no wrapper', () => {
      const { container } = render(<Toggle label="Teste" className="minha-classe" />);
      expect((container.firstChild as HTMLElement).classList.contains('minha-classe')).toBe(true);
    });

    it('usa o id fornecido', () => {
      render(<Toggle label="Teste" id="meu-id" />);
      expect(screen.getByRole('switch').getAttribute('id')).toBe('meu-id');
    });
  });

  describe('Atributos ARIA', () => {
    it('aria-checked reflete checked controlado', () => {
      const { rerender } = render(<Toggle aria-label="x" checked={false} onChange={() => {}} />);
      expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'false');
      rerender(<Toggle aria-label="x" checked onChange={() => {}} />);
      expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'true');
    });

    it('aria-checked reflete defaultChecked e acompanha a alternância', async () => {
      const user = userEvent.setup();
      render(<Toggle aria-label="x" defaultChecked />);
      const sw = screen.getByRole('switch');
      expect(sw).toHaveAttribute('aria-checked', 'true');
      await user.click(sw);
      expect(sw).toHaveAttribute('aria-checked', 'false');
    });

    it('esconde o controle visual dos leitores de tela', () => {
      const { container } = render(<Toggle aria-label="x" />);
      expect(container.querySelector('[class*="control"]')).toHaveAttribute('aria-hidden', 'true');
    });
  });

  describe('Interação', () => {
    it('chama onChange ao clicar', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(<Toggle aria-label="x" onChange={onChange} />);
      await user.click(screen.getByRole('switch'));
      expect(onChange).toHaveBeenCalledTimes(1);
    });

    it('clicar no texto do label alterna', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(<Toggle label="Alternar" onChange={onChange} />);
      await user.click(screen.getByText('Alternar'));
      expect(onChange).toHaveBeenCalledTimes(1);
    });

    it('Space alterna', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(<Toggle aria-label="x" onChange={onChange} />);
      screen.getByRole('switch').focus();
      await user.keyboard(' ');
      expect(onChange).toHaveBeenCalledTimes(1);
    });

    it('Enter alterna', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(<Toggle aria-label="x" onChange={onChange} />);
      screen.getByRole('switch').focus();
      await user.keyboard('{Enter}');
      expect(onChange).toHaveBeenCalledTimes(1);
      expect(screen.getByRole('switch')).toBeChecked();
    });

    it('chama onKeyDown externo', async () => {
      const user = userEvent.setup();
      const onKeyDown = vi.fn();
      render(<Toggle aria-label="x" onKeyDown={onKeyDown} />);
      screen.getByRole('switch').focus();
      await user.keyboard('{Enter}');
      expect(onKeyDown).toHaveBeenCalled();
    });
  });

  describe('Desabilitado', () => {
    it('fica desabilitado e não dispara onChange', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(<Toggle aria-label="x" disabled onChange={onChange} />);
      const sw = screen.getByRole('switch');
      expect(sw).toBeDisabled();
      await user.click(sw);
      expect(onChange).not.toHaveBeenCalled();
    });
  });
});
