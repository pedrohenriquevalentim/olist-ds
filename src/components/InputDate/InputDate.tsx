import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import styles from './InputDate.module.css';
import { Icon } from '../Icon';
import { Calendar, type CalendarProps } from '../Calendar/Calendar';

export interface InputDateProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    'onChange' | 'value' | 'defaultValue' | 'type' | 'min' | 'max' | 'maxLength' | 'inputMode'
  > {
  /** Texto do label acima do campo */
  label?: string;
  /** Placeholder exibido quando o campo está vazio */
  placeholder?: string;
  /** Exibe o texto de apoio abaixo do campo */
  hasSupport?: boolean;
  /** Texto de apoio (padrão: dica do formato DD/MM/AAAA) */
  supportText?: string;
  /** Exibe ícone de tooltip ao lado do label */
  hasTooltip?: boolean;
  /** Texto do tooltip */
  tooltipText?: string;
  /** Estado de erro — sobrepõe estilos de borda e apoio */
  isError?: boolean;
  /** Desabilita o campo */
  isDisabled?: boolean;
  /** Ícone decorativo à direita (ReactNode). Padrão: calendário */
  icon?: React.ReactNode;
  /** Conteúdo do popover (ex.: Calendar), exibido abaixo do campo */
  calendar?: React.ReactNode;
  /** Valor controlado no formato DD/MM/AAAA */
  value?: string;
  /** Valor inicial (modo não controlado) no formato DD/MM/AAAA */
  defaultValue?: string;
  /** Disparado ao digitar; `date` só vem preenchido quando a data completa é válida e está no intervalo */
  onChange?: (value: string, date: Date | null) => void;
  /** Menor data aceita */
  min?: Date;
  /** Maior data aceita */
  max?: Date;
  /** Controla a abertura do popover */
  open?: boolean;
  /** Abertura inicial do popover (modo não controlado) */
  defaultOpen?: boolean;
  /** Disparado quando o popover pede para abrir ou fechar */
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

const FORMAT_HINT = 'Formato: DD/MM/AAAA';

const onlyDigits = (text: string) => text.replace(/\D/g, '').slice(0, 8);

/** Aplica a máscara DD/MM/AAAA a uma sequência de dígitos */
export const maskDate = (digits: string) => {
  const d = digits.slice(0, 8);
  if (d.length <= 2) return d;
  if (d.length <= 4) return `${d.slice(0, 2)}/${d.slice(2)}`;
  return `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}`;
};

/** Converte "DD/MM/AAAA" em Date; retorna null se incompleta ou inexistente */
export const parseDate = (text: string): Date | null => {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(text);
  if (!match) return null;
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  if (year < 1) return null;
  const date = new Date(2000, 0, 1);
  date.setFullYear(year, month - 1, day);
  const isReal =
    date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
  return isReal ? date : null;
};

const startOfDay = (date: Date) => {
  const copy = new Date(date.getTime());
  copy.setHours(0, 0, 0, 0);
  return copy.getTime();
};

export const InputDate = ({
  label,
  placeholder = 'DD/MM/AAAA',
  hasSupport = false,
  supportText = FORMAT_HINT,
  hasTooltip = false,
  tooltipText = 'tooltip text',
  isError = false,
  isDisabled = false,
  icon,
  calendar,
  value,
  defaultValue = '',
  onChange,
  min,
  max,
  open,
  defaultOpen = false,
  onOpenChange,
  className,
  id: externalId,
  name,
  onFocus,
  onClick,
  onKeyDown,
  ...rest
}: InputDateProps) => {
  const generatedId = useId();
  const inputId = externalId ?? generatedId;
  const supportId = `${inputId}-support`;
  const popoverId = `${inputId}-popover`;

  const containerRef = useRef<HTMLDivElement>(null);
  const [innerValue, setInnerValue] = useState(() => maskDate(onlyDigits(defaultValue)));
  const [innerOpen, setInnerOpen] = useState(defaultOpen);

  const isValueControlled = value !== undefined;
  const currentValue = isValueControlled ? maskDate(onlyDigits(value)) : innerValue;
  const hasCalendar = Boolean(calendar);
  const isOpenControlled = open !== undefined;
  const isOpen = hasCalendar && !isDisabled && (isOpenControlled ? open : innerOpen);

  const setOpen = useCallback(
    (next: boolean) => {
      if (!isOpenControlled) setInnerOpen(next);
      onOpenChange?.(next);
    },
    [isOpenControlled, onOpenChange],
  );

  // Fecha ao clicar fora do campo/popover
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleMouseDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleMouseDown);
    return () => document.removeEventListener('mousedown', handleMouseDown);
  }, [isOpen, setOpen]);

  const resolveDate = (text: string): Date | null => {
    const date = parseDate(text);
    if (!date) return null;
    const time = startOfDay(date);
    if (min && time < startOfDay(min)) return null;
    if (max && time > startOfDay(max)) return null;
    return date;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    let digits = onlyDigits(raw);
    const previousDigits = onlyDigits(currentValue);
    // Apagar só uma barra não altera os dígitos: remove o dígito anterior para não travar
    if (raw.length < currentValue.length && digits.length === previousDigits.length) {
      digits = digits.slice(0, -1);
    }
    const masked = maskDate(digits);
    if (!isValueControlled) setInnerValue(masked);
    onChange?.(masked, resolveDate(masked));
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    onFocus?.(e);
    if (hasCalendar && !isOpen) setOpen(true);
  };

  const handleClick = (e: React.MouseEvent<HTMLInputElement>) => {
    onClick?.(e);
    if (hasCalendar && !isOpen) setOpen(true);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(e);
    if (e.key === 'Escape' && isOpen) {
      e.stopPropagation();
      setOpen(false);
    }
  };

  const handleContainerKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape' && isOpen) {
      setOpen(false);
      containerRef.current?.querySelector('input')?.focus();
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    const next = e.relatedTarget as Node | null;
    if (isOpen && next && !e.currentTarget.contains(next)) setOpen(false);
  };

  const state = isDisabled ? 'disabled' : isError ? 'error' : 'default';
  const showSupport = hasSupport && Boolean(supportText);

  return (
    <div
      className={[styles.wrapper, className].filter(Boolean).join(' ')}
      data-state={state}
    >
      {label && (
        <div className={styles.labelRow}>
          <label htmlFor={inputId} className={styles.label}>
            {label}
          </label>
          {hasTooltip && (
            <div className={styles.tooltipWrapper} role="tooltip" aria-label={tooltipText}>
              <Icon name="help-circle" size={16} color="currentColor" />
            </div>
          )}
        </div>
      )}

      <div
        ref={containerRef}
        className={styles.fieldContainer}
        onKeyDown={handleContainerKeyDown}
        onBlur={handleBlur}
      >
        <div className={styles.inputBase}>
          <input
            id={inputId}
            name={name}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            maxLength={10}
            className={styles.input}
            placeholder={placeholder}
            value={currentValue}
            onChange={handleChange}
            onFocus={handleFocus}
            onClick={handleClick}
            onKeyDown={handleKeyDown}
            disabled={isDisabled}
            aria-label={label ? undefined : placeholder}
            aria-invalid={isError ? true : undefined}
            aria-describedby={showSupport ? supportId : undefined}
            role={hasCalendar ? 'combobox' : undefined}
            aria-haspopup={hasCalendar ? 'dialog' : undefined}
            aria-expanded={hasCalendar ? isOpen : undefined}
            aria-controls={hasCalendar && isOpen ? popoverId : undefined}
            {...rest}
          />
          <span className={styles.icon} aria-hidden="true">
            {icon ?? <Icon name="calendar" size={16} color="currentColor" />}
          </span>
        </div>

        {isOpen && (
          <div id={popoverId} role="dialog" aria-label="Escolher data" className={styles.popover}>
            {React.isValidElement<CalendarProps>(calendar) && calendar.type === Calendar
              ? React.cloneElement(calendar, { context: calendar.props.context ?? 'popover' })
              : calendar}
          </div>
        )}
      </div>

      {showSupport && (
        <p
          id={supportId}
          className={styles.supportText}
          role={isError ? 'alert' : undefined}
        >
          {supportText}
        </p>
      )}
    </div>
  );
};
