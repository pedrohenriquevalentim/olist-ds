import React, { useEffect, useRef, useState } from 'react';
import styles from './Toast.module.css';
import { Button } from '../Button';
import { ButtonIcon } from '../ButtonIcon';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';

export type ToastIntent = 'neutral' | 'informative' | 'success' | 'warning' | 'error' | 'loading';

export interface ToastAction {
  label: string;
  onClick: () => void;
}

export interface ToastProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Intenção da mensagem. Define cores, ícone padrão e o papel ARIA. */
  intent?: ToastIntent;
  /** Texto principal. Obrigatório. */
  title: React.ReactNode;
  /** Texto de apoio, abaixo do título. */
  description?: React.ReactNode;
  /** Substitui o ícone padrão da intenção. */
  icon?: React.ReactNode;
  /** Ação rápida: `{ label, onClick }` vira um Button tertiary small; um ReactNode é renderizado como está. */
  action?: ToastAction | React.ReactNode;
  /** Se omitido, o botão de fechar não é exibido. */
  onClose?: () => void;
  /** Tempo em ms até fechar sozinho (mínimo 5000). Ignorado em `loading`. */
  duration?: number;
  /** Rótulo acessível do botão de fechar. */
  closeLabel?: string;
}

export const TOAST_MIN_DURATION = 5000;

const defaultIcons: Record<Exclude<ToastIntent, 'loading'>, IconName> = {
  neutral: 'informative-circle',
  informative: 'informative-circle',
  success: 'check',
  warning: 'alert-triangle',
  error: 'alert-circle',
};

const isToastAction = (value: unknown): value is ToastAction =>
  typeof value === 'object' &&
  value !== null &&
  !React.isValidElement(value) &&
  'label' in value &&
  'onClick' in value;

const Spinner = () => (
  <svg className={styles.spinner} viewBox="0 0 24 24" fill="none" data-testid="toast-spinner">
    <circle className={styles.spinnerTrack} cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.5" />
    <path
      className={styles.spinnerArc}
      d="M12 3a9 9 0 0 1 9 9"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

export const Toast = ({
  intent = 'neutral',
  title,
  description,
  icon,
  action,
  onClose,
  duration,
  closeLabel = 'Fechar notificação',
  className,
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
  onKeyDown,
  ...rest
}: ToastProps) => {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  const paused = hovered || focused;
  const isLoading = intent === 'loading';
  const isError = intent === 'error';
  const autoDismiss = !isLoading && onClose !== undefined && duration !== undefined;
  const delay = duration === undefined ? TOAST_MIN_DURATION : Math.max(duration, TOAST_MIN_DURATION);

  useEffect(() => {
    if (!autoDismiss || paused) return undefined;
    const timer = setTimeout(() => onCloseRef.current?.(), delay);
    return () => clearTimeout(timer);
  }, [autoDismiss, paused, delay]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (event.key === 'Escape' && onClose && !event.defaultPrevented) {
      onClose();
    }
  };

  const glyph = icon ?? (isLoading ? <Spinner /> : <Icon name={defaultIcons[intent as keyof typeof defaultIcons]} size={24} color="currentColor" />);

  const actionNode = isToastAction(action) ? (
    <Button variant="tertiary" size="small" onClick={action.onClick}>
      {action.label}
    </Button>
  ) : (
    action
  );

  return (
    <div
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
      className={[styles.toast, styles[intent], className].filter(Boolean).join(' ')}
      onMouseEnter={(e) => {
        setHovered(true);
        onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        setHovered(false);
        onMouseLeave?.(e);
      }}
      onFocus={(e) => {
        setFocused(true);
        onFocus?.(e);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
        onBlur?.(e);
      }}
      onKeyDown={handleKeyDown}
      {...rest}
    >
      <span className={styles.icon} aria-hidden="true">
        {glyph}
      </span>
      <div className={styles.content}>
        <p className={styles.title}>{title}</p>
        {description && <div className={styles.description}>{description}</div>}
        {action && <div className={styles.action}>{actionNode}</div>}
      </div>
      {onClose && (
        <ButtonIcon
          variant="tertiary"
          size="small"
          className={styles.close}
          icon={<Icon name="close" size={16} color="currentColor" />}
          aria-label={closeLabel}
          onClick={onClose}
        />
      )}
    </div>
  );
};
