import React, { useState } from 'react';
import styles from './Avatar.module.css';

export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Nome da pessoa ou conta. Gera as iniciais e o texto alternativo da imagem. */
  name: string;
  /** URL da imagem. Sem ela (ou se falhar ao carregar), exibe as iniciais. */
  src?: string;
  /** Substitui as iniciais calculadas a partir de `name`. */
  initials?: string;
  /** Exibe o nome ao lado do círculo. */
  showName?: boolean;
}

/**
 * Calcula as iniciais: primeira letra do primeiro e do último nome (máx. 2), em maiúsculas.
 */
export const getInitials = (name: string): string => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '';
  const first = parts[0].charAt(0);
  const last = parts.length > 1 ? parts[parts.length - 1].charAt(0) : '';
  return `${first}${last}`.toUpperCase();
};

export const Avatar = ({
  name,
  src,
  initials,
  showName = false,
  className,
  ...rest
}: AvatarProps) => {
  // Guarda a URL que falhou: ao trocar `src`, há nova tentativa sem efeito/reset
  const [failedSrc, setFailedSrc] = useState<string | undefined>(undefined);

  const hasImage = Boolean(src) && src !== failedSrc;
  const text = initials ?? getInitials(name);

  const classes = [styles.avatar, className].filter(Boolean).join(' ');

  // Sem imagem e sem nome visível, o contêiner carrega o nome acessível
  const circleA11y =
    !hasImage && !showName ? { role: 'img' as const, 'aria-label': name } : {};

  return (
    <span className={classes} {...rest}>
      <span className={styles.circle} {...circleA11y}>
        {hasImage ? (
          <img
            className={styles.image}
            src={src}
            alt={showName ? '' : name}
            onError={() => setFailedSrc(src)}
          />
        ) : (
          <span className={styles.initials} aria-hidden="true">
            {text}
          </span>
        )}
      </span>
      {showName && <span className={styles.name}>{name}</span>}
    </span>
  );
};
