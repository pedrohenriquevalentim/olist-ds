import React, { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Button } from '../Button';
import styles from './AlertDialog.module.css';

export interface AlertDialogProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Controla a visibilidade. Fechado, nada é renderizado. */
  open: boolean;
  /** `destructive` troca apenas o botão de confirmação para `intent="danger"`. */
  type?: 'default' | 'destructive';
  /** Título do diálogo. Descreve a decisão em uma frase curta. */
  title: React.ReactNode;
  /** Texto de apoio com a consequência da ação. */
  description?: React.ReactNode;
  /** Rótulo do botão de cancelar (ação segura, recebe o foco inicial). */
  cancelLabel?: string;
  /** Rótulo do botão de confirmar. */
  confirmLabel: string;
  /** Chamado ao clicar em cancelar ou pressionar Escape. */
  onCancel?: () => void;
  /** Chamado ao clicar em confirmar. */
  onConfirm?: () => void;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const AlertDialog = ({
  open,
  type = 'default',
  title,
  description,
  cancelLabel = 'Cancelar',
  confirmLabel,
  onCancel,
  onConfirm,
  className,
  ...rest
}: AlertDialogProps) => {
  const titleId = useId();
  const descriptionId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const cancelRef = useRef<HTMLDivElement>(null);
  const onCancelRef = useRef(onCancel);

  useEffect(() => {
    onCancelRef.current = onCancel;
  }, [onCancel]);

  useEffect(() => {
    if (!open) return undefined;

    const opener = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    cancelRef.current?.querySelector<HTMLElement>('button')?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCancelRef.current?.();
        return;
      }
      if (event.key !== 'Tab') return;
      const dialog = dialogRef.current;
      if (!dialog) return;
      const items = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) {
        event.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (!dialog.contains(active)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (opener && typeof opener.focus === 'function') opener.focus();
    };
  }, [open]);

  if (!open) return null;

  return createPortal(
    <div className={styles.backdrop}>
      <div
        {...rest}
        ref={dialogRef}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        className={[styles.dialog, className].filter(Boolean).join(' ')}
      >
        <div className={styles.content}>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
          {description && (
            <p id={descriptionId} className={styles.description}>
              {description}
            </p>
          )}
        </div>
        <div className={styles.actions}>
          <div ref={cancelRef} className={styles.action}>
            <Button variant="secondary" size="medium" onClick={onCancel}>
              {cancelLabel}
            </Button>
          </div>
          <Button
            variant="primary"
            size="medium"
            intent={type === 'destructive' ? 'danger' : 'default'}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>,
    document.body,
  );
};
