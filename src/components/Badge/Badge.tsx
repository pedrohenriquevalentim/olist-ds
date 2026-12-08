import React from 'react';
import styles from './Badge.module.css';
import { Icon, type IconName } from '../Icon';

export type BadgeTagIntent = 'brand' | 'accent' | 'informative' | 'neutral';
export type BadgeStatusIntent = 'success' | 'error' | 'warning' | 'brand' | 'informative' | 'neutral';

interface BadgeBaseProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** Texto do badge. Obrigatório: o significado nunca depende só da cor. */
  children: React.ReactNode;
  /** Ícone personalizado. Se omitido, usa o ícone padrão do intent. Deve herdar a cor via `currentColor`. */
  icon?: React.ReactNode;
}

export interface BadgeTagProps extends BadgeBaseProps {
  type: 'tag';
  intent: BadgeTagIntent;
}

export interface BadgeStatusProps extends BadgeBaseProps {
  type: 'status';
  intent: BadgeStatusIntent;
}

export type BadgeProps = BadgeTagProps | BadgeStatusProps;

/* Ícone padrão por intent. O Icon não tem "check-circle" nem "x-circle":
   usamos "check" e "cancel" (glifos sem círculo) como os mais próximos. */
const defaultIcons: Record<BadgeProps['type'], Record<string, IconName>> = {
  tag: {
    brand: 'globe',
    accent: 'globe',
    informative: 'informative-circle',
    neutral: 'globe',
  },
  status: {
    success: 'check',
    error: 'cancel',
    warning: 'alert-circle',
    brand: 'globe',
    informative: 'informative-circle',
    neutral: 'globe',
  },
};

export const Badge = ({ type, intent, icon, children, className, ...rest }: BadgeProps) => {
  const iconContent =
    icon !== undefined && icon !== null && icon !== false ? (
      icon
    ) : (
      <Icon name={defaultIcons[type][intent]} size={16} color="currentColor" />
    );

  return (
    <span
      data-type={type}
      data-intent={intent}
      className={[styles.badge, styles[type], styles[intent], className].filter(Boolean).join(' ')}
      {...rest}
    >
      <span className={styles.icon} aria-hidden="true">
        {iconContent}
      </span>
      <span className={styles.label}>{children}</span>
    </span>
  );
};
