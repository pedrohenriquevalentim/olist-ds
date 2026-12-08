import React from 'react';
import styles from './Scrollbar.module.css';

export type ScrollbarOrientation = 'vertical' | 'horizontal' | 'both';

export interface ScrollbarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Rótulo acessível da região rolável. Obrigatório: é o que o leitor de tela anuncia. */
  'aria-label': string;
  /** Eixo de rolagem. */
  orientation?: ScrollbarOrientation;
  /** Conteúdo que excede o espaço disponível. */
  children?: React.ReactNode;
}

export const Scrollbar = ({
  orientation = 'vertical',
  children,
  className,
  ...rest
}: ScrollbarProps) => (
  <div
    role="region"
    tabIndex={0}
    {...rest}
    className={[styles.scrollbar, styles[orientation], className].filter(Boolean).join(' ')}
  >
    {children}
  </div>
);
