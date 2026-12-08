import React, { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ButtonIcon } from '../ButtonIcon';
import { Icon } from '../Icon';
import { Overlay } from '../Overlay';
import styles from './Modal.module.css';

export interface ModalProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Controla a visibilidade. Fechado, nada é renderizado. */
  open: boolean;
  /** Título da janela. Descreve a tarefa em uma frase curta. */
  title: React.ReactNode;
  /** Corpo da janela. Slot livre (texto, formulário); rola internamente quando excede a altura. */
  children?: React.ReactNode;
  /** Ações do rodapé (botões), alinhadas ao fim. */
  actions?: React.ReactNode;
  /** Substitui o botão fechar padrão. Se usar o seu, ele recebe o foco inicial. */
  closeButton?: React.ReactNode;
  /** Chamado ao clicar no botão fechar, no fundo (overlay) ou pressionar Escape. */
  onClose?: () => void;
  /** Rótulo acessível do botão fechar padrão. */
  closeLabel?: string;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const Modal = ({
  open,
  title,
  children,
  actions,
  closeButton,
  onClose,
  closeLabel = 'Fechar',
  className,
  ...rest
}: ModalProps) => {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return undefined;

    const opener = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const closeFocusable = closeRef.current?.querySelector<HTMLElement>(FOCUSABLE);
    const firstFocusable = dialogRef.current?.querySelector<HTMLElement>(FOCUSABLE);
    (closeFocusable ?? firstFocusable)?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current?.();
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
    <Overlay onClick={() => onClose?.()} className={styles.overlay}>
      <div
        {...rest}
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={[styles.modal, className].filter(Boolean).join(' ')}
      >
        <div className={styles.header}>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
          <div ref={closeRef} className={styles.close}>
            {closeButton ?? (
              <ButtonIcon
                variant="tertiary"
                size="big"
                aria-label={closeLabel}
                icon={<Icon name="close" size={24} color="currentColor" />}
                onClick={onClose}
              />
            )}
          </div>
        </div>
        {children && <div className={styles.body}>{children}</div>}
        {actions && <div className={styles.actions}>{actions}</div>}
      </div>
    </Overlay>,
    document.body,
  );
};
