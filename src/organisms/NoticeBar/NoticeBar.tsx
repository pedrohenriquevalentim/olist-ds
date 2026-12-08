import React from 'react';
import { AlertBar } from '../../components/AlertBar';
import type { AlertBarIntent } from '../../components/AlertBar';

export type NoticeBarIntent = AlertBarIntent;

export interface NoticeBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Intenção do aviso. Define cores e o papel ARIA (`alert` em error, `status` nas demais). */
  intent?: NoticeBarIntent;
  /** Texto do aviso, em uma única linha. */
  message: React.ReactNode;
  /** Ícone opcional. Use `currentColor` nos SVGs para herdar a cor da intenção. */
  icon?: React.ReactNode;
  /** Ação opcional: passe um `Link` ou um `Button` (size small) do DS. */
  action?: React.ReactNode;
  /** Quando informado, exibe o botão de dispensar e chama esta função ao clicar. */
  onDismiss?: () => void;
  /** Rótulo acessível do botão de dispensar. */
  dismissLabel?: string;
}

export const NoticeBar = ({
  intent = 'brand',
  message,
  icon,
  action,
  onDismiss,
  dismissLabel = 'Dispensar aviso',
  ...rest
}: NoticeBarProps) => (
  <AlertBar
    intent={intent}
    message={message}
    icon={icon}
    action={action}
    onClose={onDismiss}
    closeLabel={dismissLabel}
    {...rest}
  />
);
