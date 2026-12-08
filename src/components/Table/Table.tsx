import React, { createContext, useContext, useId } from 'react';
import styles from './Table.module.css';
import { Checkbox } from '../Checkbox';

// ── Tipos públicos ─────────────────────────────────────────────────────────

export type TableSize = 'small' | 'medium' | 'big';
export type TableSortDirection = 'asc' | 'desc' | 'none';

export interface TableProps extends React.TableHTMLAttributes<HTMLTableElement> {
  /** Altura das linhas: small 32px, medium 36px, big 40px */
  size?: TableSize;
  /** Exibe a coluna de checkbox para selecionar linhas */
  selectable?: boolean;
  /** Ids das linhas selecionadas (componente controlado) */
  selectedIds?: string[];
  /** Chamado com a nova lista de ids selecionados */
  onSelectionChange?: (selectedIds: string[]) => void;
  /** Ids de todas as linhas visíveis — usados pelo "selecionar todos" */
  rowIds?: string[];
  /** Conteúdo da barra de ações em lote (ex.: Buttons). Aparece com linhas selecionadas */
  bulkActions?: React.ReactNode;
  /** Classe CSS adicional para o elemento table */
  className?: string;
}

export type TableHeadProps = React.HTMLAttributes<HTMLTableSectionElement>;
export type TableBodyProps = React.HTMLAttributes<HTMLTableSectionElement>;

export interface TableRowProps extends React.HTMLAttributes<HTMLTableRowElement> {
  /** Identificador da linha usado na seleção. Obrigatório com `selectable` */
  rowId?: string;
  /** Rótulo acessível do checkbox da linha */
  selectLabel?: string;
}

export interface TableHeadCellProps
  extends Omit<React.ThHTMLAttributes<HTMLTableCellElement>, 'onClick'> {
  /** Torna o cabeçalho ordenável (botão com Enter e Espaço) */
  sortable?: boolean;
  /** Direção atual da ordenação desta coluna */
  sortDirection?: TableSortDirection;
  /** Chamado ao acionar a ordenação */
  onSort?: () => void;
  /** Ícone de ordenação — usa um SVG interno por padrão */
  sortIcon?: React.ReactNode;
}

export type TableCellProps = React.TdHTMLAttributes<HTMLTableCellElement> & {
  /** Usa a cor secundária de texto */
  secondary?: boolean;
};

// ── Contexto ───────────────────────────────────────────────────────────────

interface TableContextValue {
  size: TableSize;
  selectable: boolean;
  selectedIds: string[];
  rowIds: string[];
  toggleRow: (id: string, checked: boolean) => void;
  toggleAll: (checked: boolean) => void;
}

const TableContext = createContext<TableContextValue>({
  size: 'medium',
  selectable: false,
  selectedIds: [],
  rowIds: [],
  toggleRow: () => undefined,
  toggleAll: () => undefined,
});

const join = (...parts: Array<string | false | undefined>) =>
  parts.filter(Boolean).join(' ');

const sizeClass: Record<TableSize, string> = {
  small: styles.sizeSmall,
  medium: styles.sizeMedium,
  big: styles.sizeBig,
};

const DefaultSortIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
    <path
      d="M8 3v10M8 13l-3-3M8 13l3-3"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// ── Componente principal ───────────────────────────────────────────────────

export const Table = ({
  size = 'medium',
  selectable = false,
  selectedIds = [],
  onSelectionChange,
  rowIds = [],
  bulkActions,
  className,
  children,
  ...rest
}: TableProps) => {
  const countId = useId();

  const toggleRow = (id: string, checked: boolean) => {
    const next = checked
      ? [...selectedIds.filter((s) => s !== id), id]
      : selectedIds.filter((s) => s !== id);
    onSelectionChange?.(next);
  };

  const toggleAll = (checked: boolean) => {
    onSelectionChange?.(checked ? [...rowIds] : []);
  };

  const count = selectedIds.length;

  return (
    <TableContext.Provider
      value={{ size, selectable, selectedIds, rowIds, toggleRow, toggleAll }}
    >
      <div className={styles.wrapper}>
        {selectable && bulkActions && (
          <div
            role="region"
            aria-label="Ações em lote"
            aria-live="polite"
            className={styles.bulkRegion}
          >
            {count > 0 && (
              <div className={styles.bulkBar}>
                <span id={countId} className={styles.bulkCount}>
                  {count === 1 ? '1 selecionado' : `${count} selecionados`}
                </span>
                <div className={styles.bulkActions}>{bulkActions}</div>
              </div>
            )}
          </div>
        )}
        <table
          {...rest}
          className={join(styles.table, sizeClass[size], className)}
        >
          {children}
        </table>
      </div>
    </TableContext.Provider>
  );
};

export const TableHead = ({ children, className, ...rest }: TableHeadProps) => {
  const { selectable, rowIds, selectedIds, toggleAll } = useContext(TableContext);
  const selectedCount = rowIds.filter((id) => selectedIds.includes(id)).length;
  const allSelected = rowIds.length > 0 && selectedCount === rowIds.length;
  const someSelected = selectedCount > 0 && !allSelected;

  return (
    <thead {...rest} className={join(styles.head, className)}>
      <tr className={styles.headRow}>
        {selectable && (
          <th scope="col" className={join(styles.headCell, styles.selectCell)}>
            <Checkbox
              size="small"
              aria-label="Selecionar todos"
              checked={allSelected}
              isIndeterminate={someSelected}
              onChange={(e) => toggleAll(e.target.checked)}
            />
          </th>
        )}
        {children}
      </tr>
    </thead>
  );
};

export const TableBody = ({ children, className, ...rest }: TableBodyProps) => (
  <tbody {...rest} className={join(styles.body, className)}>
    {children}
  </tbody>
);

export const TableRow = ({
  rowId,
  selectLabel = 'Selecionar linha',
  children,
  className,
  ...rest
}: TableRowProps) => {
  const { selectable, selectedIds, toggleRow } = useContext(TableContext);
  const selected = selectable && rowId !== undefined && selectedIds.includes(rowId);

  return (
    <tr
      {...rest}
      aria-selected={selectable ? selected : undefined}
      className={join(styles.row, selected && styles.rowSelected, className)}
    >
      {selectable && (
        <td className={join(styles.cell, styles.selectCell)}>
          <Checkbox
            size="small"
            aria-label={selectLabel}
            checked={selected}
            disabled={rowId === undefined}
            onChange={(e) => rowId !== undefined && toggleRow(rowId, e.target.checked)}
          />
        </td>
      )}
      {children}
    </tr>
  );
};

export const TableHeadCell = ({
  sortable = false,
  sortDirection = 'none',
  onSort,
  sortIcon,
  children,
  className,
  scope = 'col',
  ...rest
}: TableHeadCellProps) => {
  const ariaSort = sortable
    ? sortDirection === 'asc'
      ? 'ascending'
      : sortDirection === 'desc'
        ? 'descending'
        : 'none'
    : undefined;

  return (
    <th
      {...rest}
      scope={scope}
      aria-sort={ariaSort}
      className={join(styles.headCell, className)}
    >
      {sortable ? (
        <button type="button" className={styles.sortButton} onClick={onSort}>
          <span>{children}</span>
          <span
            className={join(
              styles.sortIcon,
              sortDirection === 'asc' && styles.sortAsc,
              sortDirection === 'desc' && styles.sortDesc,
              sortDirection !== 'none' && styles.sortActive,
            )}
            aria-hidden="true"
          >
            {sortIcon ?? <DefaultSortIcon />}
          </span>
        </button>
      ) : (
        children
      )}
    </th>
  );
};

export const TableCell = ({
  secondary = false,
  children,
  className,
  ...rest
}: TableCellProps) => (
  <td
    {...rest}
    className={join(styles.cell, secondary && styles.cellSecondary, className)}
  >
    {children}
  </td>
);
