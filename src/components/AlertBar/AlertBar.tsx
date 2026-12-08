import React from 'react';
import styles from './AlertBar.module.css';
import { ButtonIcon } from '../ButtonIcon';
import { Icon } from '../Icon';

export type AlertBarIntent = 'brand' | 'neutral' | 'informative' | 'success' | 'warning' | 'error';

export interface AlertBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Intenção do aviso. Define cores e o papel ARIA (`alert` em error, `status` nas demais). */
  intent?: AlertBarIntent;
  /** Texto do aviso, em uma única linha. */
  message: React.ReactNode;
  /** Ícone opcional. Use `currentColor` nos SVGs para herdar a cor da intenção. */
  icon?: React.ReactNode;
  /** Ação opcional, como um Link ou Button. */
  action?: React.ReactNode;
  /** Quando informado, exibe o botão de fechar e chama esta função ao clicar. */
  onClose?: () => void;
  /** Rótulo acessível do botão de fechar. */
  closeLabel?: string;
}

export const AlertBar = ({
  intent = 'neutral',
  message,
  icon,
  action,
  onClose,
  closeLabel = 'Fechar',
  className,
  ...rest
}: AlertBarProps) => (
  <div
    role={intent === 'error' ? 'alert' : 'status'}
    className={[styles.alertBar, styles[intent], className].filter(Boolean).join(' ')}
    {...rest}
  >
    <div className={[styles.content, icon && styles.contentWithIcon].filter(Boolean).join(' ')}>
      {icon && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      <p className={styles.message}>{message}</p>
    </div>
    {action && <div className={styles.action}>{action}</div>}
    {onClose && (
      <ButtonIcon
        variant="tertiary"
        size="big"
        aria-label={closeLabel}
        icon={<Icon name="close" size={24} color="currentColor" />}
        onClick={onClose}
      />
    )}
  </div>
);
