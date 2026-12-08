import React from 'react';
import styles from './ButtonIcon.module.css';

export interface ButtonIconProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary';
  /** Significado da ação: `danger` para ações destrutivas (excluir, remover). */
  intent?: 'default' | 'danger';
  size?: 'big' | 'medium' | 'small';
  icon: React.ReactNode;
  /** Obrigatório: o ícone sozinho não tem nome acessível. */
  'aria-label': string;
}

export const ButtonIcon = ({
  variant = 'primary',
  intent = 'default',
  size = 'big',
  icon,
  disabled = false,
  type = 'button',
  className,
  ...rest
}: ButtonIconProps) => (
  <button
    type={type}
    className={[
      styles.buttonIcon,
      styles[variant],
      intent === 'danger' && styles.danger,
      size !== 'big' && styles[size],
      className,
    ]
      .filter(Boolean)
      .join(' ')}
    disabled={disabled}
    {...rest}
  >
    <span className={styles.iconWrapper} aria-hidden="true">
      {icon}
    </span>
  </button>
);
