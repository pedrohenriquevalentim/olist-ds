import React, { useState } from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AlertDialog } from './AlertDialog';

const setup = (props: Partial<React.ComponentProps<typeof AlertDialog>> = {}) =>
  render(
    <AlertDialog
      open
      title="Excluir produto?"
      description="Essa ação não pode ser desfeita."
      confirmLabel="Excluir"
      {...props}
    />,
  );

describe('AlertDialog', () => {
  describe('Renderização básica', () => {
    it('não renderiza quando fechado', () => {
      setup({ open: false });
      expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
    });

    it('renderiza no body via portal com título, descrição e botões', () => {
      const { container } = setup();
      expect(container).toBeEmptyDOMElement();
      expect(screen.getByRole('alertdialog')).toBeInTheDocument();
      expect(screen.getByText('Excluir produto?')).toBeInTheDocument();
      expect(screen.getByText('Essa ação não pode ser desfeita.')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Cancelar' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Excluir' })).toBeInTheDocument();
    });

    it('usa cancelLabel customizado', () => {
      setup({ cancelLabel: 'Voltar' });
      expect(screen.getByRole('button', { name: 'Voltar' })).toBeInTheDocument();
    });

    it('funciona sem descrição e sem aria-describedby', () => {
      setup({ description: undefined });
      expect(screen.getByRole('alertdialog')).not.toHaveAttribute('aria-describedby');
    });

    it('aplica className e repassa atributos nativos', () => {
      setup({ className: 'extra', 'data-testid': 'dlg' } as never);
      expect(screen.getByTestId('dlg')).toHaveClass('extra');
    });
  });

  describe('Atributos ARIA', () => {
    it('define role, aria-modal e relações de rótulo', () => {
      setup();
      const dialog = screen.getByRole('alertdialog');
      expect(dialog).toHaveAttribute('aria-modal', 'true');
      expect(dialog).toHaveAccessibleName('Excluir produto?');
      expect(dialog).toHaveAccessibleDescription('Essa ação não pode ser desfeita.');
    });
  });

  describe('Foco', () => {
    it('foca o botão cancelar ao abrir, nunca o destrutivo', () => {
      setup({ type: 'destructive' });
      expect(screen.getByRole('button', { name: 'Cancelar' })).toHaveFocus();
    });

    it('mantém o foco em ciclo com Tab e Shift+Tab', async () => {
      const user = userEvent.setup();
      setup();
      const cancel = screen.getByRole('button', { name: 'Cancelar' });
      const confirm = screen.getByRole('button', { name: 'Excluir' });
      await user.tab();
      expect(confirm).toHaveFocus();
      await user.tab();
      expect(cancel).toHaveFocus();
      await user.tab({ shift: true });
      expect(confirm).toHaveFocus();
    });

    it('devolve o foco ao elemento que abriu ao fechar', async () => {
      const user = userEvent.setup();
      const Host = () => {
        const [open, setOpen] = useState(false);
        return (
          <>
            <button onClick={() => setOpen(true)}>Abrir</button>
            <AlertDialog
              open={open}
              title="Título"
              confirmLabel="Ok"
              onCancel={() => setOpen(false)}
            />
          </>
        );
      };
      render(<Host />);
      const opener = screen.getByRole('button', { name: 'Abrir' });
      await user.click(opener);
      expect(screen.getByRole('button', { name: 'Cancelar' })).toHaveFocus();
      await user.keyboard('{Escape}');
      expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
      expect(opener).toHaveFocus();
    });
  });

  describe('Interações', () => {
    it('Escape chama onCancel', async () => {
      const onCancel = vi.fn();
      setup({ onCancel });
      await userEvent.keyboard('{Escape}');
      expect(onCancel).toHaveBeenCalledTimes(1);
    });

    it('clicar no backdrop não fecha nem chama callbacks', async () => {
      const onCancel = vi.fn();
      const onConfirm = vi.fn();
      setup({ onCancel, onConfirm });
      const backdrop = screen.getByRole('alertdialog').parentElement as HTMLElement;
      await userEvent.click(backdrop);
      expect(onCancel).not.toHaveBeenCalled();
      expect(onConfirm).not.toHaveBeenCalled();
      expect(screen.getByRole('alertdialog')).toBeInTheDocument();
    });

    it('chama onCancel e onConfirm nos botões', async () => {
      const onCancel = vi.fn();
      const onConfirm = vi.fn();
      setup({ onCancel, onConfirm });
      await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }));
      await userEvent.click(screen.getByRole('button', { name: 'Excluir' }));
      expect(onCancel).toHaveBeenCalledTimes(1);
      expect(onConfirm).toHaveBeenCalledTimes(1);
    });

    it('trava o scroll do body e restaura ao fechar', () => {
      document.body.style.overflow = 'auto';
      const { rerender } = setup();
      expect(document.body.style.overflow).toBe('hidden');
      rerender(<AlertDialog open={false} title="x" confirmLabel="y" />);
      expect(document.body.style.overflow).toBe('auto');
      document.body.style.overflow = '';
    });
  });

  describe('Variantes', () => {
    it('type=destructive usa intent danger no botão de confirmação', () => {
      const { unmount } = setup({ type: 'destructive' });
      const danger = screen.getByRole('button', { name: 'Excluir' }).className;
      const cancel = screen.getByRole('button', { name: 'Cancelar' }).className;
      unmount();
      setup({ type: 'default' });
      const normal = screen.getByRole('button', { name: 'Excluir' }).className;
      expect(danger).not.toBe(normal);
      expect(danger).toMatch(/danger/);
      expect(normal).not.toMatch(/danger/);
      expect(cancel).not.toMatch(/danger/);
    });
  });
});
