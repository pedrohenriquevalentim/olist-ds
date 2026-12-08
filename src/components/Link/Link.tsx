import React from 'react';
import styles from './Link.module.css';

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'paragraph' | 'description';
  intent?: 'default' | 'danger';
  disabled?: boolean;
  leadIcon?: React.ReactNode;
  actionIcon?: React.ReactNode;
}

export const Link = ({
  variant = 'paragraph',
  intent = 'default',
  disabled = false,
  leadIcon,
  actionIcon,
  children,
  className,
  href,
  tabIndex,
  ...rest
}: LinkProps) => {
  const classes = [
    styles.link,
    styles[variant],
    intent === 'danger' ? styles.danger : undefined,
    disabled ? styles.disabled : undefined,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <a
      className={classes}
      // <a> não tem disabled nativo: removemos o href e sinalizamos via ARIA
      href={disabled ? undefined : href}
      aria-disabled={disabled ? 'true' : undefined}
      tabIndex={disabled ? -1 : tabIndex}
      {...rest}
    >
      {leadIcon && (
        <span className={styles.iconWrapper} aria-hidden="true">
          {leadIcon}
        </span>
      )}
      {children && <span className={styles.label}>{children}</span>}
      {actionIcon && (
        <span className={styles.iconWrapper} aria-hidden="true">
          {actionIcon}
        </span>
      )}
    </a>
  );
};
