import React from 'react';
import styles from './Pagination.module.css';
import { Icon } from '../Icon';
import { Dropdown } from '../Dropdown';

// ── Tipos públicos ─────────────────────────────────────────────────────────

export type PaginationItem = number | 'dots-left' | 'dots-right';

export interface PaginationProps
  extends Omit<React.HTMLAttributes<HTMLElement>, 'onChange'> {
  /** Página atual (a partir de 1) */
  page: number;
  /** Total de páginas. Com 1 ou menos, o componente não renderiza */
  pageCount: number;
  /** Chamado com o número da página escolhida */
  onPageChange?: (page: number) => void;
  /** Quantas páginas mostrar de cada lado da página atual */
  siblingCount?: number;
  /** Exibe o seletor "Escolher página" */
  showPageSelect?: boolean;
  /** Exibe o indicador "Página X de Y" */
  showIndicator?: boolean;
  /** Ícone do botão anterior — usa o Icon interno por padrão */
  previousIcon?: React.ReactNode;
  /** Ícone do botão próximo — usa o Icon interno por padrão */
  nextIcon?: React.ReactNode;
  /** Ícone de chevron do seletor — usa o Icon interno por padrão */
  chevronIcon?: React.ReactNode;
  /** Classe CSS adicional para o nav */
  className?: string;
}

// ── Algoritmo (função pura) ────────────────────────────────────────────────

const range = (start: number, end: number): number[] =>
  Array.from({ length: Math.max(end - start + 1, 0) }, (_, i) => start + i);

/**
 * Calcula os itens exibidos: números de página e reticências.
 * Mantém sempre a primeira e a última página.
 */
export const getPageItems = (
  page: number,
  pageCount: number,
  siblingCount = 1,
): PaginationItem[] => {
  const total = Math.max(Math.floor(pageCount), 0);
  const s = Math.max(Math.floor(siblingCount), 0);
  if (total === 0) return [];
  const current = Math.min(Math.max(Math.floor(page), 1), total);

  if (total <= 2 * s + 5) return range(1, total);

  const leftSibling = Math.max(current - s, 2);
  const rightSibling = Math.min(current + s, total - 1);
  const showLeftDots = leftSibling > 3;
  const showRightDots = rightSibling < total - 2;

  let items: PaginationItem[];
  if (!showLeftDots && showRightDots) {
    items = [...range(1, 2 * s + 3), 'dots-right', total];
  } else if (showLeftDots && !showRightDots) {
    items = [1, 'dots-left', ...range(total - 2 * s - 2, total)];
  } else {
    items = [
      1,
      'dots-left',
      ...range(leftSibling, rightSibling),
      'dots-right',
      total,
    ];
  }

  // Reticência que esconderia uma única página mostra o número
  return items.map((item, i) => {
    if (typeof item === 'number') return item;
    const before = items[i - 1] as number;
    const after = items[i + 1] as number;
    return after - before === 2 ? before + 1 : item;
  });
};

const pad = (n: number) => String(n).padStart(2, '0');

// ── Componente principal ───────────────────────────────────────────────────

export const Pagination = ({
  page,
  pageCount,
  onPageChange,
  siblingCount = 1,
  showPageSelect = true,
  showIndicator = true,
  previousIcon,
  nextIcon,
  chevronIcon,
  className,
  'aria-label': ariaLabel = 'Paginação',
  ...rest
}: PaginationProps) => {
  if (pageCount <= 1) return null;

  const current = Math.min(Math.max(Math.floor(page), 1), pageCount);
  const items = getPageItems(current, pageCount, siblingCount);
  const isFirst = current === 1;
  const isLast = current === pageCount;

  const selectOptions = range(1, pageCount).map((n) => ({
    value: String(n),
    label: String(n),
  }));

  return (
    <nav
      {...rest}
      aria-label={ariaLabel}
      className={[styles.pagination, className].filter(Boolean).join(' ')}
    >
      {showIndicator && (
        <span className={styles.indicator}>
          Página {pad(current)} de {pad(pageCount)}
        </span>
      )}

      <div className={styles.control}>
        <button
          type="button"
          className={styles.item}
          aria-label="Página anterior"
          disabled={isFirst}
          onClick={() => onPageChange?.(current - 1)}
        >
          <span className={styles.icon} aria-hidden="true">
            {previousIcon ?? (
              <Icon name="chevron-left" size={16} color="currentColor" />
            )}
          </span>
        </button>

        {items.map((item) =>
          typeof item === 'number' ? (
            <button
              key={item}
              type="button"
              className={[
                styles.item,
                styles.pageNumber,
                item === current ? styles.itemSelected : '',
              ]
                .filter(Boolean)
                .join(' ')}
              aria-label={`Página ${item}`}
              aria-current={item === current ? 'page' : undefined}
              onClick={() => onPageChange?.(item)}
            >
              {item}
            </button>
          ) : (
            <span
              key={item}
              className={`${styles.item} ${styles.dots}`}
              aria-hidden="true"
            >
              …
            </span>
          ),
        )}

        <button
          type="button"
          className={styles.item}
          aria-label="Próxima página"
          disabled={isLast}
          onClick={() => onPageChange?.(current + 1)}
        >
          <span className={styles.icon} aria-hidden="true">
            {nextIcon ?? (
              <Icon name="chevron-right" size={16} color="currentColor" />
            )}
          </span>
        </button>
      </div>

      {showPageSelect && (
        <div className={styles.select}>
          {/* value="" mantém o gatilho sempre com o placeholder "Escolher página" */}
          <Dropdown
            aria-label="Escolher página"
            placeholder="Escolher página"
            options={selectOptions}
            value=""
            chevronIcon={chevronIcon}
            onChange={(v) => onPageChange?.(Number(v))}
          />
        </div>
      )}
    </nav>
  );
};
