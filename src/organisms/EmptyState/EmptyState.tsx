import React from 'react';
import styles from './EmptyState.module.css';
import { Icon } from '../../components/Icon';
import type { IconName } from '../../components/Icon';

export type EmptyStateTipo =
  | 'vazio'
  | 'sem-resultado'
  | 'erro'
  | 'sem-permissao'
  | 'sucesso'
  | 'primeiro-uso'
  | 'educativo';

export interface EmptyStateProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Situação representada. Define o layout e o ícone padrão. */
  tipo?: EmptyStateTipo;
  /** Título do estado. */
  title: string;
  /** Texto de apoio abaixo do título. */
  description?: string;
  /** Nível do título (`h2`, `h3` ou `h4`) para manter a hierarquia da página. */
  titleAs?: 'h2' | 'h3' | 'h4';
  /** Ícone do estado. Quando omitido, usa o ícone padrão do tipo. Use `currentColor` nos SVGs. */
  icon?: React.ReactNode;
  /** Mídia do tipo `primeiro-uso` (imagem ou ilustração). */
  media?: React.ReactNode;
  /** Texto curto acima do título, só no tipo `primeiro-uso`. */
  eyebrow?: string;
  /** Ações do estado: no máximo uma primária e uma secundária (Button size small). */
  actions?: React.ReactNode;
  /** Cards de apoio do tipo `educativo`. */
  children?: React.ReactNode;
}

const ICONE_PADRAO: Partial<Record<EmptyStateTipo, IconName>> = {
  vazio: 'package-shopping',
  'sem-resultado': 'search',
  erro: 'alert-circle',
  'sem-permissao': 'lock',
  sucesso: 'check',
};

export const EmptyState = ({
  tipo = 'vazio',
  title,
  description,
  titleAs: TitleTag = 'h3',
  icon,
  media,
  eyebrow,
  actions,
  children,
  className,
  ...rest
}: EmptyStateProps) => {
  const iconeNome = ICONE_PADRAO[tipo];
  const iconeNode =
    icon ?? (iconeNome ? <Icon name={iconeNome} size={32} color="currentColor" /> : null);

  const classes = [
    styles.emptyState,
    tipo === 'primeiro-uso' && styles.primeiroUso,
    tipo === 'educativo' && styles.educativo,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const textos = (
    <div className={styles.text}>
      {tipo === 'primeiro-uso' && eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <TitleTag className={styles.title}>{title}</TitleTag>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );

  return (
    <div role={tipo === 'erro' ? 'alert' : undefined} className={classes} {...rest}>
      {tipo === 'primeiro-uso' ? (
        <>
          {media && <div className={styles.media}>{media}</div>}
          <div className={styles.body}>
            {textos}
            {actions && <div className={styles.actions}>{actions}</div>}
          </div>
        </>
      ) : tipo === 'educativo' ? (
        <>
          {textos}
          {children && <div className={styles.cards}>{children}</div>}
        </>
      ) : (
        <>
          {iconeNode && (
            <span className={styles.iconFrame} aria-hidden="true">
              {iconeNode}
            </span>
          )}
          {textos}
          {actions && <div className={styles.actions}>{actions}</div>}
        </>
      )}
    </div>
  );
};
