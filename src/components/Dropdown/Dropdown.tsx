import React, {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  KeyboardEvent,
} from 'react';
import styles from './Dropdown.module.css';
import { Icon } from '../Icon';
import { Checkbox } from '../Checkbox';

// ── Tipos públicos ─────────────────────────────────────────────────────────

export interface DropdownOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface DropdownBase
  extends Omit<
    React.HTMLAttributes<HTMLDivElement>,
    'onChange' | 'defaultValue' | 'aria-label'
  > {
  /** Lista de opções */
  options?: DropdownOption[];
  /** Texto exibido quando nada está selecionado */
  placeholder?: string;
  /** Rótulo acessível — obrigatório, pois o gatilho não tem label visível */
  'aria-label': string;
  /** Desabilita o gatilho */
  disabled?: boolean;
  /** Ícone de chevron — usa o Icon interno por padrão */
  chevronIcon?: React.ReactNode;
  /** Ícone de seleção nos itens marcados (single) */
  checkIcon?: React.ReactNode;
  /** Classe CSS adicional para o wrapper */
  className?: string;
}

export interface DropdownSingleProps extends DropdownBase {
  variant?: 'single';
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
}

export interface DropdownMultiProps extends DropdownBase {
  variant: 'multi';
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
}

export type DropdownProps = DropdownSingleProps | DropdownMultiProps;

const isMultiProps = (p: DropdownProps): p is DropdownMultiProps =>
  p.variant === 'multi';

const noop = () => undefined;

// ── Sub-componente: DropdownTrigger ────────────────────────────────────────
// Apresentação do gatilho pill (combobox). Estado e handlers vêm do pai.

interface DropdownTriggerProps {
  triggerRef: React.RefObject<HTMLButtonElement | null>;
  listboxId: string;
  isOpen: boolean;
  isFilled: boolean;
  disabled: boolean;
  activeOptionId?: string;
  ariaLabel: string;
  text: string;
  chevronIcon?: React.ReactNode;
  onToggle: () => void;
  onKeyDown: (e: KeyboardEvent<HTMLButtonElement>) => void;
}

const DropdownTrigger = ({
  triggerRef,
  listboxId,
  isOpen,
  isFilled,
  disabled,
  activeOptionId,
  ariaLabel,
  text,
  chevronIcon,
  onToggle,
  onKeyDown,
}: DropdownTriggerProps) => (
  <button
    ref={triggerRef}
    type="button"
    role="combobox"
    aria-label={ariaLabel}
    aria-haspopup="listbox"
    aria-expanded={isOpen}
    aria-controls={isOpen ? listboxId : undefined}
    aria-activedescendant={activeOptionId}
    disabled={disabled}
    className={[
      styles.trigger,
      isOpen ? styles.triggerOpen : '',
      isFilled ? styles.triggerFilled : '',
    ]
      .filter(Boolean)
      .join(' ')}
    onClick={onToggle}
    onKeyDown={onKeyDown}
  >
    <span className={styles.triggerText}>{text}</span>
    <span className={styles.chevron} aria-hidden="true">
      {chevronIcon ?? (
        <Icon
          name={isOpen ? 'chevron-top' : 'chevron-down'}
          size={16}
          color="currentColor"
        />
      )}
    </span>
  </button>
);

// ── Sub-componente: DropdownList ───────────────────────────────────────────
// Popover com a lista de opções (role="listbox").

interface DropdownListProps {
  listboxId: string;
  isMulti: boolean;
  ariaLabel: string;
  options: DropdownOption[];
  selectedValues: string[];
  focusedIndex: number;
  checkIcon?: React.ReactNode;
  onSelect: (option: DropdownOption) => void;
  onFocusIndex: (index: number) => void;
}

const DropdownList = ({
  listboxId,
  isMulti,
  ariaLabel,
  options,
  selectedValues,
  focusedIndex,
  checkIcon,
  onSelect,
  onFocusIndex,
}: DropdownListProps) => (
  <div className={styles.popover}>
    <ul
      id={listboxId}
      role="listbox"
      aria-label={ariaLabel}
      aria-multiselectable={isMulti || undefined}
      className={styles.listbox}
    >
      {options.length === 0 && (
        <li className={styles.emptyMessage} role="presentation">
          Nenhuma opção disponível
        </li>
      )}
      {options.map((option, index) => {
        const isSelected = selectedValues.includes(option.value);
        return (
          <li
            key={option.value}
            id={`${listboxId}-option-${index}`}
            role="option"
            aria-selected={isSelected}
            aria-disabled={option.disabled || undefined}
            className={[
              styles.item,
              isSelected ? styles.itemSelected : '',
              focusedIndex === index ? styles.itemFocused : '',
              option.disabled ? styles.itemDisabled : '',
            ]
              .filter(Boolean)
              .join(' ')}
            // Evita que o clique tire o foco do gatilho (aria-activedescendant)
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => onSelect(option)}
            onMouseEnter={() => onFocusIndex(index)}
          >
            <span className={styles.itemLabel}>{option.label}</span>
            {isMulti ? (
              // Indicador visual reutilizando o Checkbox do DS. Fora da árvore
              // de acessibilidade e do tab order: a semântica de seleção vem
              // de role="option" + aria-selected.
              <span className={styles.itemCheckbox} aria-hidden="true">
                <Checkbox
                  checked={isSelected}
                  disabled={option.disabled}
                  tabIndex={-1}
                  readOnly
                  onChange={noop}
                />
              </span>
            ) : (
              isSelected && (
                <span className={styles.itemCheck} aria-hidden="true">
                  {checkIcon ?? (
                    <Icon name="check" size={16} color="currentColor" />
                  )}
                </span>
              )
            )}
          </li>
        );
      })}
    </ul>
  </div>
);

// ── Componente principal ───────────────────────────────────────────────────

export const Dropdown = (props: DropdownProps) => {
  const {
    options = [],
    placeholder = 'Selecionar',
    'aria-label': ariaLabel,
    disabled = false,
    chevronIcon,
    checkIcon,
    className,
    // Props de união e de estado são descartadas do rest para não chegarem ao DOM
    /* eslint-disable @typescript-eslint/no-unused-vars */
    variant: _variant,
    value: _value,
    defaultValue: _defaultValue,
    onChange: _onChange,
    /* eslint-enable @typescript-eslint/no-unused-vars */
    ...rest
  } = props;

  const multiProps = isMultiProps(props) ? props : undefined;
  const singleProps = isMultiProps(props) ? undefined : props;
  const isMulti = multiProps !== undefined;

  const listboxId = `${useId()}-listbox`;

  const [isOpen, setIsOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  // Estado interno só vale no modo não controlado (value === undefined)
  const [internalValues, setInternalValues] = useState<string[]>(() => {
    if (multiProps) return multiProps.defaultValue ?? [];
    return singleProps?.defaultValue ? [singleProps.defaultValue] : [];
  });

  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const isControlled = props.value !== undefined;
  const selectedValues: string[] = isControlled
    ? multiProps
      ? multiProps.value ?? []
      : singleProps?.value
        ? [singleProps.value]
        : []
    : internalValues;

  const isFilled = selectedValues.length > 0;

  // ── Abrir / fechar ───────────────────────────────────────────────────────
  const openList = useCallback(() => {
    if (disabled) return;
    setIsOpen(true);
    setFocusedIndex(-1);
  }, [disabled]);

  const closeList = useCallback(() => {
    setIsOpen(false);
    setFocusedIndex(-1);
  }, []);

  const toggleList = () => {
    if (isOpen) closeList();
    else openList();
  };

  // ── Click-outside ────────────────────────────────────────────────────────
  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        closeList();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, closeList]);

  // ── Selecionar item ──────────────────────────────────────────────────────
  const handleSelect = (option: DropdownOption) => {
    if (option.disabled) return;

    if (multiProps) {
      const next = selectedValues.includes(option.value)
        ? selectedValues.filter((v) => v !== option.value)
        : [...selectedValues, option.value];
      if (!isControlled) setInternalValues(next);
      multiProps.onChange?.(next);
    } else if (singleProps) {
      if (!isControlled) setInternalValues([option.value]);
      singleProps.onChange?.(option.value);
      closeList();
      triggerRef.current?.focus();
    }
  };

  // ── Navegação por teclado (foco permanece no gatilho) ────────────────────
  const moveFocus = (from: number, step: 1 | -1) => {
    // Pula opções desabilitadas
    let i = from + step;
    while (i >= 0 && i < options.length && options[i].disabled) i += step;
    return i >= 0 && i < options.length ? i : from;
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        if (!isOpen) openList();
        setFocusedIndex((prev) => moveFocus(prev, 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        if (!isOpen) openList();
        setFocusedIndex((prev) => (prev < 0 ? moveFocus(options.length, -1) : moveFocus(prev, -1)));
        break;
      case 'Home':
        if (!isOpen) break;
        e.preventDefault();
        setFocusedIndex(moveFocus(-1, 1));
        break;
      case 'End':
        if (!isOpen) break;
        e.preventDefault();
        setFocusedIndex(moveFocus(options.length, -1));
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        if (isOpen && focusedIndex >= 0 && options[focusedIndex]) {
          handleSelect(options[focusedIndex]);
        } else if (e.key === ' ' || !isOpen) {
          toggleList();
        } else {
          closeList();
        }
        break;
      case 'Escape':
        if (!isOpen) break;
        e.preventDefault();
        closeList();
        triggerRef.current?.focus();
        break;
      case 'Tab':
        // Não impede o Tab: apenas fecha a lista
        if (isOpen) closeList();
        break;
    }
  };

  // ── Item ativo (aria-activedescendant) ───────────────────────────────────
  const activeOptionId =
    isOpen && focusedIndex >= 0 && options[focusedIndex]
      ? `${listboxId}-option-${focusedIndex}`
      : undefined;

  useEffect(() => {
    if (!activeOptionId) return;
    const el = document.getElementById(activeOptionId);
    // jsdom não implementa scrollIntoView
    if (typeof el?.scrollIntoView === 'function') {
      el.scrollIntoView({ block: 'nearest' });
    }
  }, [activeOptionId]);

  // ── Texto do gatilho ─────────────────────────────────────────────────────
  const labelOf = (v: string) => options.find((o) => o.value === v)?.label;
  let triggerText = placeholder;
  if (selectedValues.length === 1) {
    triggerText = labelOf(selectedValues[0]) ?? placeholder;
  } else if (selectedValues.length > 1) {
    triggerText = `${selectedValues.length} selecionados`;
  }

  return (
    <div
      {...rest}
      ref={wrapperRef}
      className={[styles.wrapper, className].filter(Boolean).join(' ')}
    >
      <DropdownTrigger
        triggerRef={triggerRef}
        listboxId={listboxId}
        isOpen={isOpen}
        isFilled={isFilled}
        disabled={disabled}
        activeOptionId={activeOptionId}
        ariaLabel={ariaLabel}
        text={triggerText}
        chevronIcon={chevronIcon}
        onToggle={toggleList}
        onKeyDown={handleKeyDown}
      />
      {isOpen && (
        <DropdownList
          listboxId={listboxId}
          isMulti={isMulti}
          ariaLabel={ariaLabel}
          options={options}
          selectedValues={selectedValues}
          focusedIndex={focusedIndex}
          checkIcon={checkIcon}
          onSelect={handleSelect}
          onFocusIndex={setFocusedIndex}
        />
      )}
    </div>
  );
};
