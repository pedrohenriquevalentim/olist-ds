import React from 'react';
import styles from './Button.module.css';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary';
  /** Significado da ação: `danger` para ações destrutivas (excluir, remover). */
  intent?: 'default' | 'danger';
  size?: 'big' | 'medium' | 'small';
  label?: string;
  leadIcon?: React.ReactNode;
  actionIcon?: React.ReactNode;
}

export const Button = ({
  variant = 'primary',
  intent = 'default',
  size = 'big',
  label,
  leadIcon,
  actionIcon,
  children,
  disabled = false,
  type = 'button',
  className,
  ...rest
}: ButtonProps) => {
  const content = children ?? label;

  return (
    <button
      type={type}
      className={[
        styles.button,
        styles[variant],
        intent === 'danger' && styles.danger,
        styles[size],
        leadIcon && styles.hasLeadIcon,
        actionIcon && styles.hasActionIcon,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      disabled={disabled}
      {...rest}
    >
      {leadIcon && (
        <span className={styles.iconWrapper} aria-hidden="true">
          {leadIcon}
        </span>
      )}
      {content && <span className={styles.label}>{content}</span>}
      {actionIcon && (
        <span className={styles.iconWrapper} aria-hidden="true">
          {actionIcon}
        </span>
      )}
    </button>
  );
};
