import React from 'react';
import styles from './ContentCard.module.css';

export type ContentCardSurface = 'padrao' | 'sutil' | 'destaque';
export type ContentCardLayout = 'vertical' | 'horizontal' | 'horizontal-invertido';
export type ContentCardPadding = 'none' | 'compact' | 'default' | 'comfortable';

export interface ContentCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Superfície do card: container (`padrao`), system (`sutil`) ou degradê suave (`destaque`). */
  surface?: ContentCardSurface;
  /** Posição da mídia: no topo (`vertical`) ou nas laterais (`horizontal`, `horizontal-invertido`). */
  layout?: ContentCardLayout;
  /** Espaçamento interno do conteúdo. `none` leva o conteúdo até a borda. */
  padding?: ContentCardPadding;
  /** Título do cabeçalho. */
  title?: React.ReactNode;
  /** Nível do título para manter a hierarquia da página. */
  titleAs?: 'h2' | 'h3' | 'h4';
  /** Descrição de apoio abaixo do título. */
  description?: React.ReactNode;
  /** Mídia (imagem ou ilustração). Na horizontal tem largura fixa de 96px. */
  media?: React.ReactNode;
  /** Ação do cabeçalho, como um ButtonIcon ou Link. */
  action?: React.ReactNode;
  /** Rodapé, geralmente com botões small. */
  footer?: React.ReactNode;
  /** Mostra um divisor acima do rodapé. */
  showDivider?: boolean;
  /** Marca o card como escolhido (borda de 2px). */
  selected?: boolean;
  /** Torna o card selecionável: `radio` ou `checkbox`. Usa `selected` como valor. */
  selectable?: 'radio' | 'checkbox';
  /** Desabilita o card: atenua o conteúdo, remove a sombra e tira o foco. */
  disabled?: boolean;
  /** Corpo do card (slot). */
  children?: React.ReactNode;
}

const PADDING_CLASS: Record<ContentCardPadding, string> = {
  none: styles.paddingNone,
  compact: styles.paddingCompact,
  default: styles.paddingDefault,
  comfortable: styles.paddingComfortable,
};

export const ContentCard = ({
  surface = 'padrao',
  layout = 'vertical',
  padding = 'default',
  title,
  titleAs: TitleTag = 'h3',
  description,
  media,
  action,
  footer,
  showDivider = false,
  selected = false,
  selectable,
  disabled = false,
  children,
  className,
  onClick,
  onKeyDown,
  ...rest
}: ContentCardProps) => {
  const interactive = Boolean(onClick) || Boolean(selectable);
  const role = selectable ?? (onClick ? 'button' : undefined);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (!interactive || disabled || event.defaultPrevented || event.target !== event.currentTarget) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      event.currentTarget.click();
    }
  };

  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (disabled) return;
    onClick?.(event);
  };

  const a11y: React.HTMLAttributes<HTMLDivElement> & { 'aria-checked'?: boolean; 'aria-pressed'?: boolean } = {};
  if (selectable) a11y['aria-checked'] = selected;
  else if (onClick && selected) a11y['aria-pressed'] = true;

  const hasHeader = Boolean(title || description || action);

  const classes = [
    styles.card,
    styles[`surface_${surface}`],
    styles[`layout_${layout}`],
    PADDING_CLASS[padding],
    interactive && styles.interactive,
    selected && styles.selected,
    disabled && styles.disabled,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      role={role}
      tabIndex={interactive ? (disabled ? -1 : 0) : undefined}
      aria-disabled={disabled || undefined}
      {...a11y}
      className={classes}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      {...rest}
    >
      {media && <div className={styles.media}>{media}</div>}
      <div className={styles.content}>
        {hasHeader && (
          <div className={styles.header}>
            <div className={styles.texts}>
              {title && <TitleTag className={styles.title}>{title}</TitleTag>}
              {description && <p className={styles.description}>{description}</p>}
            </div>
            {action && <div className={styles.action}>{action}</div>}
          </div>
        )}
        {children && <div className={styles.body}>{children}</div>}
        {footer && (
          <div className={styles.footer}>
            {showDivider && <hr className={styles.divider} />}
            <div className={styles.footerContent}>{footer}</div>
          </div>
        )}
      </div>
    </div>
  );
};
