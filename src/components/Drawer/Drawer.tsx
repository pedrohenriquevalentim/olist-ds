import React, { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ButtonIcon } from '../ButtonIcon';
import { Icon } from '../Icon';
import { Overlay } from '../Overlay';
import styles from './Drawer.module.css';

export interface DrawerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Controla a visibilidade. Fechado, nada é renderizado. */
  open: boolean;
  /** `media` mostra a área de mídia (400px de altura) no topo; `simple` reserva só o espaço do botão fechar. */
  content?: 'simple' | 'media';
  /** Título do painel. */
  title: React.ReactNode;
  /** Texto de apoio abaixo do título. */
  subtitle?: React.ReactNode;
  /** Mídia de destaque (imagem, vídeo). Só é renderizada na variante `media`. */
  media?: React.ReactNode;
  /** Corpo do painel. Slot livre; rola internamente quando excede a altura. */
  children?: React.ReactNode;
  /** Ações do rodapé (botões), alinhadas ao fim. */
  actions?: React.ReactNode;
  /** Chamado ao clicar no botão fechar, no fundo (overlay) ou pressionar Escape. */
  onClose?: () => void;
  /** Rótulo acessível do botão fechar. */
  closeLabel?: string;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const Drawer = ({
  open,
  content = 'simple',
  title,
  subtitle,
  media,
  children,
  actions,
  onClose,
  closeLabel = 'Fechar',
  className,
  ...rest
}: DrawerProps) => {
  const titleId = useId();
  const subtitleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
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

    const closeButton = closeRef.current?.querySelector<HTMLElement>('button');
    const firstFocusable = panelRef.current?.querySelector<HTMLElement>(FOCUSABLE);
    (closeButton ?? firstFocusable)?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current?.();
        return;
      }
      if (event.key !== 'Tab') return;
      const panel = panelRef.current;
      if (!panel) return;
      const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) {
        event.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (!panel.contains(active)) {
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

  const isMedia = content === 'media';

  return createPortal(
    <Overlay onClick={() => onClose?.()} className={styles.overlay}>
      <div
        {...rest}
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={subtitle ? subtitleId : undefined}
        className={[styles.drawer, className].filter(Boolean).join(' ')}
      >
        <div ref={closeRef} className={styles.close}>
          <ButtonIcon
            variant="secondary"
            size="medium"
            aria-label={closeLabel}
            icon={<Icon name="close" size={24} color="currentColor" />}
            onClick={onClose}
          />
        </div>
        {isMedia ? (
          <div className={styles.media}>{media}</div>
        ) : (
          <div className={styles.spacer} aria-hidden="true" />
        )}
        <div className={styles.content}>
          <div className={styles.top}>
            <h2 id={titleId} className={styles.title}>
              {title}
            </h2>
            {subtitle && (
              <p id={subtitleId} className={styles.subtitle}>
                {subtitle}
              </p>
            )}
          </div>
          {children && <div className={styles.body}>{children}</div>}
        </div>
        {actions && <div className={styles.actions}>{actions}</div>}
      </div>
    </Overlay>,
    document.body,
  );
};
