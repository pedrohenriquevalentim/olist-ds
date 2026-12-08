import React from 'react';
import styles from './Overlay.module.css';

export interface OverlayProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Chamado ao clicar no fundo escurecido. Cliques nos filhos não disparam. */
  onClick?: React.MouseEventHandler<HTMLDivElement>;
  /** Conteúdo modal (painel, diálogo) exibido acima do fundo. */
  children?: React.ReactNode;
}

export const Overlay = ({ onClick, children, className, ...rest }: OverlayProps) => (
  <div {...rest} className={[styles.overlay, className].filter(Boolean).join(' ')}>
    <div className={styles.layer} aria-hidden="true" onClick={onClick} />
    {children !== undefined && children !== null && <div className={styles.content}>{children}</div>}
  </div>
);
