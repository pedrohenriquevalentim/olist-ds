import React, { useState } from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Modal } from './Modal';

const setup = (props: Partial<React.ComponentProps<typeof Modal>> = {}) =>
  render(
    <Modal open title="Editar contato" {...props}>
      <input aria-label="Nome" />
    </Modal>,
  );

describe('Modal', () => {
  describe('Renderização básica', () => {
    it('não renderiza quando fechado', () => {
      setup({ open: false });
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('renderiza no body via portal com título e corpo', () => {
      const { container } = setup();
      expect(container).toBeEmptyDOMElement();
      expect(screen.getByRole('dialog')).toBeInTheDocument();
      expect(screen.getByText('Editar contato')).toBeInTheDocument();
      expect(screen.getByLabelText('Nome')).toBeInTheDocument();
    });

    it('renderiza o slot actions no rodapé', () => {
      setup({ actions: <button>Salvar</button> });
      expect(screen.getByRole('button', { name: 'Salvar' })).toBeInTheDocument();
    });

    it('não renderiza rodapé sem actions', () => {
      setup();
      expect(screen.getAllByRole('button')).toHaveLength(1);
    });

    it('aplica className e repassa atributos nativos', () => {
      setup({ className: 'extra', 'data-testid': 'mdl' } as never);
      expect(screen.getByTestId('mdl')).toHaveClass('extra');
    });
  });

  describe('Slots', () => {
    it('closeButton substitui o botão fechar padrão e recebe o foco inicial', () => {
      setup({ closeButton: <button>Sair</button> });
      expect(screen.queryByRole('button', { name: 'Fechar' })).not.toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Sair' })).toHaveFocus();
    });

    it('injeta ReactNode no título', () => {
      setup({ title: <span data-testid="t">Título rico</span> });
      expect(screen.getByTestId('t')).toBeInTheDocument();
    });
  });

  describe('Atributos ARIA', () => {
    it('define role, aria-modal e nome acessível pelo título', () => {
      setup();
      const dialog = screen.getByRole('dialog');
      expect(dialog).toHaveAttribute('aria-modal', 'true');
      expect(dialog).toHaveAccessibleName('Editar contato');
    });

    it('botão fechar usa closeLabel padrão e customizado', () => {
      const { unmount } = setup();
      expect(screen.getByRole('button', { name: 'Fechar' })).toBeInTheDocument();
      unmount();
      setup({ closeLabel: 'Fechar janela' });
      expect(screen.getByRole('button', { name: 'Fechar janela' })).toBeInTheDocument();
    });
  });

  describe('Foco', () => {
    it('foca o botão fechar ao abrir', () => {
      setup();
      expect(screen.getByRole('button', { name: 'Fechar' })).toHaveFocus();
    });

    it('mantém o foco em ciclo com Tab e Shift+Tab', async () => {
      const user = userEvent.setup();
      setup({ actions: <button>Salvar</button> });
      const close = screen.getByRole('button', { name: 'Fechar' });
      const input = screen.getByLabelText('Nome');
      const save = screen.getByRole('button', { name: 'Salvar' });
      await user.tab();
      expect(input).toHaveFocus();
      await user.tab();
      expect(save).toHaveFocus();
      await user.tab();
      expect(close).toHaveFocus();
      await user.tab({ shift: true });
      expect(save).toHaveFocus();
    });

    it('devolve o foco ao elemento que abriu ao fechar', async () => {
      const user = userEvent.setup();
      const Host = () => {
        const [open, setOpen] = useState(false);
        return (
          <>
            <button onClick={() => setOpen(true)}>Abrir</button>
            <Modal open={open} title="Título" onClose={() => setOpen(false)} />
          </>
        );
      };
      render(<Host />);
      const opener = screen.getByRole('button', { name: 'Abrir' });
      await user.click(opener);
      expect(screen.getByRole('button', { name: 'Fechar' })).toHaveFocus();
      await user.keyboard('{Escape}');
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      expect(opener).toHaveFocus();
    });
  });

  describe('Interações', () => {
    it('Escape chama onClose', async () => {
      const onClose = vi.fn();
      setup({ onClose });
      await userEvent.keyboard('{Escape}');
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('clicar no botão fechar chama onClose', async () => {
      const onClose = vi.fn();
      setup({ onClose });
      await userEvent.click(screen.getByRole('button', { name: 'Fechar' }));
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('clicar no fundo (overlay) chama onClose', async () => {
      const onClose = vi.fn();
      setup({ onClose });
      const layer = document.body.querySelector('[aria-hidden="true"]') as HTMLElement;
      await userEvent.click(layer);
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('clicar dentro da janela não chama onClose', async () => {
      const onClose = vi.fn();
      setup({ onClose });
      await userEvent.click(screen.getByText('Editar contato'));
      expect(onClose).not.toHaveBeenCalled();
    });

    it('trava o scroll do body e restaura ao fechar', () => {
      document.body.style.overflow = 'auto';
      const { rerender } = setup();
      expect(document.body.style.overflow).toBe('hidden');
      rerender(<Modal open={false} title="x" />);
      expect(document.body.style.overflow).toBe('auto');
      document.body.style.overflow = '';
    });
  });
});
