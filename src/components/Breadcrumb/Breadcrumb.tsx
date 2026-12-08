import React from 'react';
import styles from './Breadcrumb.module.css';
import { Icon } from '../Icon';

export interface BreadcrumbItem {
  /** Texto do nível (aceita ReactNode). */
  label: React.ReactNode;
  /** Destino do nível. Ignorado no último item, que é a página atual. */
  href?: string;
  /** Chamado ao clicar em um nível anterior (ex.: navegação via router). */
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}

export interface BreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
  /** Níveis da trilha, do mais alto ao mais baixo. O último é a página atual. */
  items: BreadcrumbItem[];
  /** Ícone do item inicial (home). Quando omitido, o item inicial não é exibido. */
  homeIcon?: React.ReactNode;
  /** Destino do item inicial. */
  homeHref?: string;
  /** Nome acessível do item inicial. */
  homeLabel?: string;
}

const Separator = () => (
  <span className={styles.separator} aria-hidden="true" data-testid="breadcrumb-separator">
    <Icon name="chevron-right" size={16} color="currentColor" />
  </span>
);

export const Breadcrumb = ({
  items,
  homeIcon,
  homeHref,
  homeLabel = 'Início',
  className,
  'aria-label': ariaLabel = 'Você está aqui',
  ...rest
}: BreadcrumbProps) => {
  const classes = [styles.breadcrumb, className].filter(Boolean).join(' ');
  const lastIndex = items.length - 1;

  return (
    <nav className={classes} aria-label={ariaLabel} {...rest}>
      <ol className={styles.list}>
        {homeIcon && (
          <li className={styles.item}>
            {/* ButtonIcon só renderiza <button>; navegação exige <a>, com as mesmas classes visuais */}
            <a className={styles.home} href={homeHref} aria-label={homeLabel}>
              <span className={styles.iconWrapper} aria-hidden="true">
                {homeIcon}
              </span>
            </a>
            {items.length > 0 && <Separator />}
          </li>
        )}
        {items.map((item, index) => {
          const isCurrent = index === lastIndex;
          const interactiveWithoutHref = !item.href && !!item.onClick;
          return (
            <li className={styles.item} key={index}>
              {isCurrent ? (
                <span className={styles.current} aria-current="page">
                  {item.label}
                </span>
              ) : (
                <>
                  <a
                    className={styles.link}
                    href={item.href}
                    onClick={item.onClick}
                    // <a> sem href não é focável nem é link: restauramos via ARIA e teclado
                    role={interactiveWithoutHref ? 'link' : undefined}
                    tabIndex={interactiveWithoutHref ? 0 : undefined}
                    onKeyDown={
                      interactiveWithoutHref
                        ? (event) => {
                            if (event.key === 'Enter') event.currentTarget.click();
                          }
                        : undefined
                    }
                  >
                    {item.label}
                  </a>
                  <Separator />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
