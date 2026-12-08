import React, { useEffect, useId, useRef, useState } from 'react';
import styles from './Calendar.module.css';
import { ButtonIcon } from '../ButtonIcon';
import { Icon } from '../Icon';

export interface CalendarProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'onChange' | 'defaultValue'
> {
  /** Data selecionada (modo controlado). Use `null` para nenhuma seleção */
  value?: Date | null;
  /** Data inicial (modo não controlado) */
  defaultValue?: Date | null;
  /** Disparado ao escolher um dia */
  onChange?: (date: Date) => void;
  /** Mês exibido (modo controlado) — qualquer dia do mês serve */
  month?: Date;
  /** Mês inicial (modo não controlado). Padrão: mês da data selecionada ou o mês atual */
  defaultMonth?: Date;
  /** Disparado ao trocar de mês (setas, PageUp/PageDown ou seletor de mês) */
  onMonthChange?: (month: Date) => void;
  /** Menor data selecionável */
  minDate?: Date;
  /** Maior data selecionável */
  maxDate?: Date;
  /** Datas desabilitadas: lista de datas ou função que recebe o dia e devolve `true` para bloquear */
  disabledDates?: Date[] | ((date: Date) => boolean);
  /** Visão exibida: grade de dias ou grade de meses (modo controlado) */
  view?: 'day' | 'month';
  /** Visão inicial (modo não controlado) */
  defaultView?: 'day' | 'month';
  /** Disparado ao alternar entre dias e meses */
  onViewChange?: (view: 'day' | 'month') => void;
  /** Primeiro dia da semana: 0 = domingo (padrão), 1 = segunda-feira */
  weekStartsOn?: 0 | 1;
  /** Formato dos dias da semana: `short` (DOM, SEG…) ou `initial` (D, S…) */
  weekdayFormat?: 'short' | 'initial';
  /** Dias com evento (ex.: feriados): recebem um ponto sob o número */
  events?: Date[];
  /** Legenda do ponto de evento (ex.: "Feriado nacional"). Só aparece se informada */
  legend?: string;
  /** Contexto de uso: `inline` (na página) ou `popover` (flutuante, com sombra de elevação) */
  context?: 'inline' | 'popover';
  /** Desabilita o calendário inteiro (cabeçalho, dias e meses) */
  disabled?: boolean;
  /** Nome acessível do calendário */
  'aria-label'?: string;
  className?: string;
}

const LOCALE = 'pt-BR';
const DAYS_IN_WEEK = 7;
const SEARCH_LIMIT = 400;

const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());
const startOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1);
const addDays = (date: Date, amount: number) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + amount);
const addMonths = (date: Date, amount: number) => {
  const target = new Date(date.getFullYear(), date.getMonth() + amount, 1);
  const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  target.setDate(Math.min(date.getDate(), lastDay));
  return target;
};
const isSameDay = (a: Date | null | undefined, b: Date | null | undefined) =>
  Boolean(a && b) &&
  a!.getFullYear() === b!.getFullYear() &&
  a!.getMonth() === b!.getMonth() &&
  a!.getDate() === b!.getDate();
const isSameMonth = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
const dayKey = (date: Date) => `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

const fullDateFormat = new Intl.DateTimeFormat(LOCALE, {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});
const monthNameFormat = new Intl.DateTimeFormat(LOCALE, { month: 'long' });
const monthShortFormat = new Intl.DateTimeFormat(LOCALE, { month: 'short' });
const weekdayShortFormat = new Intl.DateTimeFormat(LOCALE, {
  weekday: 'short',
});
const upper = (text: string) => text.toLocaleUpperCase(LOCALE);
const weekdayLongFormat = new Intl.DateTimeFormat(LOCALE, { weekday: 'long' });

/** Retorna as semanas que cobrem o mês de `month` (começando no domingo ou na segunda), incluindo dias vizinhos */
export const getMonthWeeks = (month: Date, weekStartsOn: 0 | 1 = 0): Date[][] => {
  const first = startOfMonth(month);
  const offset = (first.getDay() - weekStartsOn + DAYS_IN_WEEK) % DAYS_IN_WEEK;
  const gridStart = addDays(first, -offset);
  const lastDay = new Date(first.getFullYear(), first.getMonth() + 1, 0);
  const weekCount = Math.ceil((offset + lastDay.getDate()) / DAYS_IN_WEEK);
  return Array.from({ length: weekCount }, (_, week) =>
    Array.from({ length: DAYS_IN_WEEK }, (_, day) => addDays(gridStart, week * DAYS_IN_WEEK + day)),
  );
};

export const Calendar = ({
  value,
  defaultValue = null,
  onChange,
  month,
  defaultMonth,
  onMonthChange,
  minDate,
  maxDate,
  disabledDates,
  view,
  defaultView = 'day',
  onViewChange,
  weekStartsOn = 0,
  weekdayFormat = 'short',
  events,
  legend,
  context = 'inline',
  disabled: calendarDisabled = false,
  className,
  'aria-label': ariaLabel = 'Calendário',
  ...rest
}: CalendarProps) => {
  const titleId = useId();
  const gridRef = useRef<HTMLDivElement>(null);
  const shouldFocusRef = useRef(false);

  const [innerValue, setInnerValue] = useState<Date | null>(defaultValue);
  const [innerMonth, setInnerMonth] = useState<Date>(() =>
    startOfMonth(defaultMonth ?? defaultValue ?? new Date()),
  );
  const [innerView, setInnerView] = useState<'day' | 'month'>(defaultView);
  const [focusedDay, setFocusedDay] = useState<Date | null>(null);

  const isValueControlled = value !== undefined;
  const selected = isValueControlled ? value : innerValue;
  const visibleMonth = startOfMonth(month ?? innerMonth);
  const currentView = view ?? innerView;
  const today = new Date();

  const isDayDisabled = (date: Date) => {
    if (calendarDisabled) return true;
    const time = startOfDay(date).getTime();
    if (minDate && time < startOfDay(minDate).getTime()) return true;
    if (maxDate && time > startOfDay(maxDate).getTime()) return true;
    if (typeof disabledDates === 'function') return disabledDates(date);
    return Boolean(disabledDates?.some((blocked) => isSameDay(blocked, date)));
  };

  const isMonthDisabled = (target: Date) => {
    if (calendarDisabled) return true;
    const first = startOfMonth(target);
    const last = new Date(first.getFullYear(), first.getMonth() + 1, 0);
    if (minDate && last.getTime() < startOfDay(minDate).getTime()) return true;
    if (maxDate && first.getTime() > startOfDay(maxDate).getTime()) return true;
    return false;
  };

  const changeMonth = (next: Date) => {
    const normalized = startOfMonth(next);
    if (month === undefined) setInnerMonth(normalized);
    onMonthChange?.(normalized);
  };

  const changeView = (next: 'day' | 'month') => {
    if (view === undefined) setInnerView(next);
    onViewChange?.(next);
  };

  const selectDay = (date: Date) => {
    if (isDayDisabled(date)) return;
    if (!isValueControlled) setInnerValue(date);
    if (!isSameMonth(date, visibleMonth)) changeMonth(date);
    onChange?.(date);
  };

  // Primeiro dia habilitado a partir de `from`, andando de `step` em `step` dias
  const findEnabledDay = (from: Date, step: number): Date | null => {
    let candidate = from;
    for (let i = 0; i < SEARCH_LIMIT; i += 1) {
      if (!isDayDisabled(candidate)) return candidate;
      candidate = addDays(candidate, step);
    }
    return null;
  };

  // Dia que recebe o foco por Tab (roving tabindex): precisa estar no mês e habilitado
  const tabStop = (() => {
    const candidates = [focusedDay, selected, today];
    for (const candidate of candidates) {
      if (candidate && isSameMonth(candidate, visibleMonth) && !isDayDisabled(candidate)) {
        return candidate;
      }
    }
    return findEnabledDay(visibleMonth, 1);
  })();
  const tabStopKey = tabStop && isSameMonth(tabStop, visibleMonth) ? dayKey(tabStop) : null;

  // Move o foco para o botão do dia alvo depois que o mês certo estiver renderizado
  useEffect(() => {
    if (!shouldFocusRef.current || !focusedDay) return;
    shouldFocusRef.current = false;
    gridRef.current
      ?.querySelector<HTMLButtonElement>(`[data-day="${dayKey(focusedDay)}"]`)
      ?.focus();
  }, [focusedDay, visibleMonth]);

  const moveFocus = (target: Date | null) => {
    if (!target) return;
    shouldFocusRef.current = true;
    setFocusedDay(target);
    if (!isSameMonth(target, visibleMonth)) changeMonth(target);
  };

  const handleDayKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, date: Date) => {
    const keySteps: Record<string, number> = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -DAYS_IN_WEEK,
      ArrowDown: DAYS_IN_WEEK,
    };
    if (e.key in keySteps) {
      e.preventDefault();
      const step = keySteps[e.key];
      moveFocus(findEnabledDay(addDays(date, step), Math.sign(step)));
    } else if (e.key === 'PageUp' || e.key === 'PageDown') {
      e.preventDefault();
      const direction = e.key === 'PageUp' ? -1 : 1;
      moveFocus(findEnabledDay(addMonths(date, direction), direction));
    } else if (e.key === 'Home' || e.key === 'End') {
      e.preventDefault();
      const weekIndex = (date.getDay() - weekStartsOn + DAYS_IN_WEEK) % DAYS_IN_WEEK;
      const offset = e.key === 'Home' ? -weekIndex : DAYS_IN_WEEK - 1 - weekIndex;
      moveFocus(findEnabledDay(addDays(date, offset), e.key === 'Home' ? 1 : -1));
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      selectDay(date);
    }
  };

  const previousTarget =
    currentView === 'day' ? addMonths(visibleMonth, -1) : addMonths(visibleMonth, -12);
  const nextTarget =
    currentView === 'day' ? addMonths(visibleMonth, 1) : addMonths(visibleMonth, 12);
  const isPreviousDisabled =
    calendarDisabled || (currentView === 'day' ? isMonthDisabled(previousTarget) : false);
  const isNextDisabled =
    calendarDisabled || (currentView === 'day' ? isMonthDisabled(nextTarget) : false);

  const title =
    currentView === 'day'
      ? `${capitalize(monthNameFormat.format(visibleMonth))} ${visibleMonth.getFullYear()}`
      : String(visibleMonth.getFullYear());

  const weeks = getMonthWeeks(visibleMonth, weekStartsOn);
  const weekdays = weeks[0].map((date) => {
    const short = upper(weekdayShortFormat.format(date).replace('.', ''));
    return {
      short: weekdayFormat === 'initial' ? short.charAt(0) : short,
      long: capitalize(weekdayLongFormat.format(date)),
    };
  });
  const hasEvent = (date: Date) => Boolean(events?.some((event) => isSameDay(event, date)));

  const handleMonthPick = (index: number) => {
    changeMonth(new Date(visibleMonth.getFullYear(), index, 1));
    changeView('day');
  };

  return (
    <div
      className={[styles.calendar, context === 'popover' && styles.popover, className]
        .filter(Boolean)
        .join(' ')}
      role="group"
      aria-label={ariaLabel}
      aria-disabled={calendarDisabled || undefined}
      {...rest}
    >
      <div className={styles.header}>
        <ButtonIcon
          variant="tertiary"
          size="medium"
          aria-label={currentView === 'day' ? 'Mês anterior' : 'Ano anterior'}
          icon={<Icon name="chevron-left" size={16} color="currentColor" />}
          disabled={isPreviousDisabled}
          onClick={() => changeMonth(previousTarget)}
        />
        <button
          type="button"
          id={titleId}
          className={styles.title}
          aria-live="polite"
          aria-label={
            currentView === 'day' ? `${title}, escolher mês` : `${title}, voltar para os dias`
          }
          disabled={calendarDisabled}
          onClick={() => changeView(currentView === 'day' ? 'month' : 'day')}
        >
          <span>{title}</span>
          <span className={styles.titleIcon} aria-hidden="true">
            <Icon name="chevron-down" size={16} color="currentColor" />
          </span>
        </button>
        <ButtonIcon
          variant="tertiary"
          size="medium"
          aria-label={currentView === 'day' ? 'Próximo mês' : 'Próximo ano'}
          icon={<Icon name="chevron-right" size={16} color="currentColor" />}
          disabled={isNextDisabled}
          onClick={() => changeMonth(nextTarget)}
        />
      </div>

      <div className={styles.body}>
        {currentView === 'day' ? (
          <div ref={gridRef} role="grid" aria-labelledby={titleId} className={styles.grid}>
            <div role="row" className={styles.row}>
              {weekdays.map((weekday) => (
                <div
                  key={weekday.long}
                  role="columnheader"
                  aria-label={weekday.long}
                  className={styles.weekday}
                >
                  <span aria-hidden="true">{weekday.short}</span>
                </div>
              ))}
            </div>
            {weeks.map((week) => (
              <div role="row" className={styles.row} key={dayKey(week[0])}>
                {week.map((date) => {
                  const key = dayKey(date);
                  // No Figma os dias de outros meses ficam em branco
                  if (!isSameMonth(date, visibleMonth)) {
                    return (
                      <div key={key} role="gridcell" aria-hidden="true" className={styles.empty} />
                    );
                  }
                  const disabled = isDayDisabled(date);
                  const isSelected = isSameDay(date, selected);
                  const isToday = isSameDay(date, today);
                  const event = hasEvent(date);
                  return (
                    <button
                      key={key}
                      type="button"
                      role="gridcell"
                      data-day={key}
                      className={[styles.day, isSelected && styles.selected]
                        .filter(Boolean)
                        .join(' ')}
                      aria-label={`${capitalize(fullDateFormat.format(date))}${event && legend ? `, ${legend}` : ''}`}
                      aria-selected={isSelected}
                      aria-disabled={disabled}
                      aria-current={isToday ? 'date' : undefined}
                      disabled={disabled}
                      tabIndex={key === tabStopKey ? 0 : -1}
                      onClick={() => selectDay(date)}
                      onFocus={() => setFocusedDay(date)}
                      onKeyDown={(e) => handleDayKeyDown(e, date)}
                    >
                      <span>{date.getDate()}</span>
                      {isToday && <span className={styles.todayLabel}>hoje</span>}
                      {event && !isToday && <span className={styles.eventDot} aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        ) : (
          <div role="group" aria-label="Escolher mês" className={styles.months}>
            {[0, 1, 2, 3].map((row) => (
              <div key={row} className={styles.monthsRow}>
                {[0, 1, 2].map((col) => {
                  const index = row * 3 + col;
                  const target = new Date(visibleMonth.getFullYear(), index, 1);
                  const disabled = isMonthDisabled(target);
                  const isSelected = isSameMonth(target, visibleMonth);
                  return (
                    <button
                      key={index}
                      type="button"
                      className={[styles.monthItem, isSelected && styles.selected]
                        .filter(Boolean)
                        .join(' ')}
                      aria-label={`${capitalize(monthNameFormat.format(target))} de ${target.getFullYear()}`}
                      aria-pressed={isSelected}
                      disabled={disabled}
                      onClick={() => handleMonthPick(index)}
                    >
                      {capitalize(monthShortFormat.format(target).replace('.', ''))}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        )}
      </div>

      {legend && currentView === 'day' && (
        <div className={styles.legend}>
          <span className={styles.legendDot} aria-hidden="true" />
          <span className={styles.legendText}>{legend}</span>
        </div>
      )}
    </div>
  );
};
