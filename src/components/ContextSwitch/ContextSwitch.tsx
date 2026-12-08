import React, {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  KeyboardEvent,
  FocusEvent,
} from 'react';
import styles from './ContextSwitch.module.css';
import { Icon } from '../Icon';
import { List } from '../List';

// ── Tipos públicos ─────────────────────────────────────────────────────────

export interface ContextSwitchOption {
  value: string;
  label: string;
  /** Texto secundário (ex.: CNPJ). Aparece só na lista aberta */
  description?: string;
  /** Ícone à esquerda do item na lista (ReactNode; use currentColor) */
  icon?: React.ReactNode;
}

export interface ContextSwitchProps
  extends Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    'value' | 'defaultValue' | 'onChange' | 'children' | 'role'
  > {
  /** Contextos disponíveis */
  options?: ContextSwitchOption[];
  /** Valor do contexto atual (controlado) */
  value?: string;
  /** Disparado ao escolher outro contexto */
  onChange?: (value: string) => void;
  /** Ícone à esquerda do nome do contexto (ReactNode; use currentColor) */
  leadingIcon?: React.ReactNode;
  /** Ícone de chevron — usa o Icon interno por padrão */
  chevronIcon?: React.ReactNode;
  /** Texto exibido quando nenhum contexto está selecionado */
  placeholder?: string;
  /** Desabilita o gatilho */
  disabled?: boolean;
  /** Rótulo acessível. Padrão: "Contexto: <nome atual>" */
  'aria-label'?: string;
  /** Classe CSS adicional para o wrapper */
  className?: string;
}

const join = (...parts: Array<string | false | undefined>) =>
  parts.filter(Boolean).join(' ');

// ── Componente principal ───────────────────────────────────────────────────

export const ContextSwitch = ({
  options = [],
  value,
  onChange,
  leadingIcon,
  chevronIcon,
  placeholder = 'Selecionar contexto',
  disabled = false,
  'aria-label': ariaLabelProp,
  className,
  onClick,
  onKeyDown,
  onBlur,
  ...rest
}: ContextSwitchProps) => {
  const listboxId = `${useId()}-listbox`;
  const [isOpen, setIsOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const current = options.find((o) => o.value === value);
  const isFilled = current !== undefined;
  const triggerText = current?.label ?? placeholder;
  const ariaLabel =
    ariaLabelProp ?? (current ? `Contexto: ${current.label}` : 'Contexto');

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

  // ── Selecionar ───────────────────────────────────────────────────────────
  const handleSelect = (next: string) => {
    onChange?.(next);
    closeList();
    triggerRef.current?.focus();
  };

  // ── Teclado (foco permanece no gatilho) ──────────────────────────────────
  const moveFocus = (from: number, step: 1 | -1) => {
    const i = from + step;
    return i >= 0 && i < options.length ? i : from;
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    onKeyDown?.(e);
    if (e.defaultPrevented || disabled) return;
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        if (!isOpen) openList();
        setFocusedIndex((prev) => moveFocus(prev, 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        if (!isOpen) openList();
        setFocusedIndex((prev) =>
          prev < 0 ? options.length - 1 : moveFocus(prev, -1),
        );
        break;
      case 'Home':
        if (!isOpen) break;
        e.preventDefault();
        setFocusedIndex(options.length > 0 ? 0 : -1);
        break;
      case 'End':
        if (!isOpen) break;
        e.preventDefault();
        setFocusedIndex(options.length - 1);
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        if (isOpen && focusedIndex >= 0 && options[focusedIndex]) {
          handleSelect(options[focusedIndex].value);
        } else if (isOpen) {
          closeList();
        } else {
          openList();
        }
        break;
      case 'Escape':
        if (!isOpen) break;
        e.preventDefault();
        closeList();
        break;
    }
  };

  // Fecha ao perder o foco para fora do componente (ex.: Tab)
  const handleBlur = (e: FocusEvent<HTMLButtonElement>) => {
    onBlur?.(e);
    if (!wrapperRef.current?.contains(e.relatedTarget as Node | null)) {
      closeList();
    }
  };

  const activeOptionId =
    isOpen && focusedIndex >= 0 && options[focusedIndex]
      ? `${listboxId}-option-${focusedIndex}`
      : undefined;

  return (
    <div ref={wrapperRef} className={join(styles.wrapper, className)}>
      <button
        {...rest}
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={isOpen ? listboxId : undefined}
        aria-activedescendant={activeOptionId}
        disabled={disabled}
        className={join(
          styles.trigger,
          isOpen && styles.triggerOpen,
          isFilled && styles.triggerFilled,
        )}
        onClick={(e) => {
          onClick?.(e);
          if (e.defaultPrevented) return;
          if (isOpen) closeList();
          else openList();
        }}
        onKeyDown={handleKeyDown}
        onBlur={handleBlur}
      >
        {leadingIcon && (
          <span className={styles.icon} aria-hidden="true">
            {leadingIcon}
          </span>
        )}
        <span className={styles.label}>{triggerText}</span>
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
      {isOpen && (
        <div className={styles.popover}>
          <List
            id={listboxId}
            aria-label={ariaLabel}
            items={options}
            value={value}
            onChange={handleSelect}
            activeIndex={focusedIndex}
          />
        </div>
      )}
    </div>
  );
};
