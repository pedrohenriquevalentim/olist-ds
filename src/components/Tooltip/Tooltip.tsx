import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import styles from './Tooltip.module.css';

export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right';

export interface TooltipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'content'> {
  /** Texto curto exibido no balão. Não use conteúdo interativo. */
  content: React.ReactNode;
  /** Gatilho. Se for um elemento React, recebe `aria-describedby` diretamente. */
  children: React.ReactNode;
  /** Lado do gatilho em que o balão aparece. A seta fica na borda voltada ao gatilho. */
  placement?: TooltipPlacement;
  /** Visibilidade controlada. */
  open?: boolean;
  /** Visibilidade inicial (modo não controlado). */
  defaultOpen?: boolean;
  /** Chamado quando o balão pede para abrir ou fechar. */
  onOpenChange?: (open: boolean) => void;
  /** Id do balão. Padrão: gerado por `useId`. */
  id?: string;
  /** Atraso (ms) para abrir no hover/foco. */
  delay?: number;
}

export const Tooltip = ({
  content,
  children,
  placement = 'top',
  open,
  defaultOpen = false,
  onOpenChange,
  id,
  delay = 0,
  className,
  ...rest
}: TooltipProps) => {
  const generatedId = useId();
  const tooltipId = id ?? generatedId;
  const isControlled = open !== undefined;
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isOpen = isControlled ? open : internalOpen;
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const clearTimer = () => {
    if (timer.current !== undefined) {
      clearTimeout(timer.current);
      timer.current = undefined;
    }
  };

  const setOpen = useCallback(
    (next: boolean) => {
      if (!isControlled) setInternalOpen(next);
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange],
  );

  const show = () => {
    clearTimer();
    if (delay > 0) {
      timer.current = setTimeout(() => setOpen(true), delay);
    } else {
      setOpen(true);
    }
  };

  const hide = () => {
    clearTimer();
    if (isOpen) setOpen(false);
  };

  useEffect(() => clearTimer, []);

  // Escape fecha o balão em qualquer ponto do documento (WCAG 1.4.13)
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, setOpen]);

  const describedBy = isOpen ? tooltipId : undefined;
  const isElementChild = React.isValidElement(children);

  // Elemento: clonamos para o aria-describedby ficar no próprio controle focável.
  // Texto/outros nós: o wrapper vira focável para que teclado e touch funcionem.
  let trigger: React.ReactNode = children;
  if (isElementChild) {
    const child = children as React.ReactElement<{ 'aria-describedby'?: string }>;
    const existing = child.props['aria-describedby'];
    const merged = [existing, describedBy].filter(Boolean).join(' ') || undefined;
    trigger = React.cloneElement(child, { 'aria-describedby': merged });
  }

  const wrapperProps = isElementChild
    ? {}
    : { tabIndex: 0, 'aria-describedby': describedBy };

  return (
    <span
      className={[styles.wrapper, className].filter(Boolean).join(' ')}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
      {...wrapperProps}
      {...rest}
    >
      {trigger}
      {isOpen && (
        <span id={tooltipId} role="tooltip" className={`${styles.tooltip} ${styles[placement]}`}>
          {content}
        </span>
      )}
    </span>
  );
};
