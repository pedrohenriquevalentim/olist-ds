import React, { useEffect, useId, useState, KeyboardEvent } from 'react';
import styles from './List.module.css';
import { Checkbox } from '../Checkbox';

// ── Tipos públicos ─────────────────────────────────────────────────────────

export interface ListOption {
  value: string;
  label: string;
  /** Ícone à esquerda do texto. Cor herdada via currentColor */
  icon?: React.ReactNode;
  /** Texto secundário abaixo do rótulo (eleva o item para 48px) */
  description?: string;
  disabled?: boolean;
}

export interface ListItemProps
  extends Omit<React.LiHTMLAttributes<HTMLLIElement>, 'children' | 'role'> {
  /** Texto principal do item */
  label: string;
  /** Ícone à esquerda do texto (ReactNode; use currentColor nos SVGs) */
  icon?: React.ReactNode;
  /** Texto secundário abaixo do rótulo */
  description?: string;
  /** Item selecionado (seleção única: fundo e texto de destaque) */
  selected?: boolean;
  /** Item desabilitado */
  disabled?: boolean;
  /** Mostra o Checkbox (modo múltiplo) com este estado de marcação */
  checked?: boolean;
  /** Item com o foco virtual (navegação por teclado controlada pelo pai) */
  active?: boolean;
  className?: string;
}

interface ListBaseProps
  extends Omit<
    React.HTMLAttributes<HTMLUListElement>,
    'onChange' | 'defaultValue' | 'role'
  > {
  /** Opções exibidas */
  items: ListOption[];
  /** Modo de busca: o pai filtra os itens; a lista apenas ajusta o estilo */
  autocomplete?: boolean;
  /**
   * Índice do item ativo quando o pai controla a navegação (ex.: o foco fica
   * no campo de busca). Quando omitido, a lista é focável e navega sozinha.
   */
  activeIndex?: number;
  /** Quantidade de itens visíveis antes de aparecer a rolagem */
  maxVisibleItems?: number;
  /** Aplica fundo, raio e sombra de popover. Desative se o pai já tem a sombra */
  elevated?: boolean;
  /** Mensagem exibida quando não há itens */
  emptyMessage?: string;
  className?: string;
}

export interface ListSingleProps extends ListBaseProps {
  multiple?: false;
  value?: string;
  onChange?: (value: string) => void;
}

export interface ListMultipleProps extends ListBaseProps {
  multiple: true;
  value?: string[];
  onChange?: (value: string[]) => void;
}

export type ListProps = ListSingleProps | ListMultipleProps;

const noop = () => undefined;

const join = (...parts: Array<string | false | undefined>) =>
  parts.filter(Boolean).join(' ');

// ── ListItem ───────────────────────────────────────────────────────────────

export const ListItem = ({
  label,
  icon,
  description,
  selected = false,
  disabled = false,
  checked,
  active = false,
  className,
  ...rest
}: ListItemProps) => {
  const isMultiple = checked !== undefined;
  return (
    <li
      {...rest}
      role="option"
      aria-selected={isMultiple ? checked : selected}
      aria-disabled={disabled || undefined}
      className={join(
        styles.item,
        description && styles.itemWithDescription,
        selected && !isMultiple && styles.itemSelected,
        active && styles.itemActive,
        disabled && styles.itemDisabled,
        className,
      )}
    >
      {icon && (
        <span className={styles.itemIcon} aria-hidden="true">
          {icon}
        </span>
      )}
      <span className={styles.itemContent}>
        <span className={styles.itemLabel}>{label}</span>
        {description && (
          <span className={styles.itemDescription}>{description}</span>
        )}
      </span>
      {isMultiple && (
        // Indicador visual reutilizando o Checkbox: fora da árvore de
        // acessibilidade e do tab order (a semântica vem de aria-selected)
        <span className={styles.itemCheckbox} aria-hidden="true">
          <Checkbox
            checked={checked}
            disabled={disabled}
            tabIndex={-1}
            readOnly
            onChange={noop}
          />
        </span>
      )}
    </li>
  );
};

// ── List ───────────────────────────────────────────────────────────────────

export const List = (props: ListProps) => {
  const {
    items,
    autocomplete = false,
    activeIndex,
    maxVisibleItems = 10,
    elevated = true,
    emptyMessage = 'Nenhuma opção disponível',
    className,
    id,
    style,
    onKeyDown,
    // Props de união descartadas do rest para não chegarem ao DOM
    /* eslint-disable @typescript-eslint/no-unused-vars */
    multiple: _multiple,
    value: _value,
    onChange: _onChange,
    /* eslint-enable @typescript-eslint/no-unused-vars */
    ...rest
  } = props;

  const isMultiple = props.multiple === true;
  const generatedId = useId();
  const listId = id ?? generatedId;
  const optionId = (index: number) => `${listId}-option-${index}`;

  const selectedValues: string[] = props.multiple
    ? props.value ?? []
    : props.value !== undefined
      ? [props.value]
      : [];

  // Navegação própria só quando o pai não controla activeIndex
  const isSelfManaged = activeIndex === undefined;
  const [internalIndex, setInternalIndex] = useState(-1);
  const currentIndex = isSelfManaged ? internalIndex : activeIndex;

  const select = (option: ListOption) => {
    if (option.disabled) return;
    if (props.multiple) {
      const next = selectedValues.includes(option.value)
        ? selectedValues.filter((v) => v !== option.value)
        : [...selectedValues, option.value];
      props.onChange?.(next);
    } else {
      props.onChange?.(option.value);
    }
  };

  const move = (from: number, step: 1 | -1) => {
    let i = from + step;
    while (i >= 0 && i < items.length && items[i].disabled) i += step;
    return i >= 0 && i < items.length ? i : from;
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLUListElement>) => {
    onKeyDown?.(e);
    if (e.defaultPrevented || !isSelfManaged) return;
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setInternalIndex((prev) => move(prev, 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setInternalIndex((prev) =>
          prev < 0 ? move(items.length, -1) : move(prev, -1),
        );
        break;
      case 'Home':
        e.preventDefault();
        setInternalIndex(move(-1, 1));
        break;
      case 'End':
        e.preventDefault();
        setInternalIndex(move(items.length, -1));
        break;
      case 'Enter':
        if (currentIndex >= 0 && items[currentIndex]) {
          e.preventDefault();
          select(items[currentIndex]);
        }
        break;
    }
  };

  useEffect(() => {
    if (currentIndex < 0) return;
    const el = document.getElementById(optionId(currentIndex));
    // jsdom não implementa scrollIntoView
    if (typeof el?.scrollIntoView === 'function') {
      el.scrollIntoView({ block: 'nearest' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex, listId]);

  // Altura máxima = N itens + espaços entre eles + padding, só com tokens
  const maxHeight = `calc(var(--list-list-item-size-height) * ${maxVisibleItems} + var(--list-spacing-item-gap) * ${maxVisibleItems - 1} + var(--list-spacing-padding) * 2)`;

  return (
    <ul
      {...rest}
      id={listId}
      role="listbox"
      aria-multiselectable={isMultiple || undefined}
      aria-activedescendant={
        isSelfManaged && currentIndex >= 0 ? optionId(currentIndex) : undefined
      }
      tabIndex={isSelfManaged ? 0 : undefined}
      style={{ maxHeight, ...style }}
      className={join(
        styles.list,
        elevated && styles.elevated,
        autocomplete && styles.autocomplete,
        className,
      )}
      onKeyDown={handleKeyDown}
    >
      {items.length === 0 && (
        <li className={styles.emptyMessage} role="presentation">
          {emptyMessage}
        </li>
      )}
      {items.map((option, index) => {
        const isSelected = selectedValues.includes(option.value);
        return (
          <ListItem
            key={option.value}
            id={optionId(index)}
            label={option.label}
            icon={option.icon}
            description={option.description}
            disabled={option.disabled}
            selected={isSelected}
            checked={isMultiple ? isSelected : undefined}
            active={currentIndex === index}
            // Evita que o clique tire o foco do campo do pai
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => select(option)}
            onMouseEnter={
              isSelfManaged ? () => setInternalIndex(index) : undefined
            }
          />
        );
      })}
    </ul>
  );
};
