import React, { useId, useRef, useState } from 'react';
import styles from './InputToken.module.css';
import { Icon } from '../Icon';

export interface InputTokenProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** Texto do label acima das caixas */
  label?: string;
  /** Quantidade de caixas (um caractere por caixa) */
  length?: number;
  /** Valor controlado */
  value?: string;
  /** Valor inicial (modo não controlado) */
  defaultValue?: string;
  /** Callback disparado a cada alteração do código */
  onChange?: (value: string) => void;
  /** Callback disparado ao preencher todas as caixas */
  onComplete?: (value: string) => void;
  /** Tipo de caractere aceito: só dígitos ou letras e dígitos */
  characters?: 'numeric' | 'alphanumeric';
  /** Exibe o texto de apoio abaixo das caixas */
  hasSupport?: boolean;
  /** Texto de apoio */
  supportText?: string;
  /** Exibe ícone de tooltip ao lado do label */
  hasTooltip?: boolean;
  /** Texto do tooltip */
  tooltipText?: string;
  /** Estado de sucesso */
  isSuccess?: boolean;
  /** Estado de erro */
  isError?: boolean;
  /** Desabilita o campo */
  isDisabled?: boolean;
  /** Nome enviado em formulários (campo oculto com o código completo) */
  name?: string;
  className?: string;
  id?: string;
}

const NUMERIC = /^[0-9]$/;
const ALPHANUMERIC = /^[A-Za-z0-9]$/;

export const InputToken = ({
  label,
  length = 6,
  value,
  defaultValue = '',
  onChange,
  onComplete,
  characters = 'numeric',
  hasSupport = false,
  supportText,
  hasTooltip = false,
  tooltipText = 'tooltip text',
  isSuccess = false,
  isError = false,
  isDisabled = false,
  name,
  className,
  id: externalId,
  ...rest
}: InputTokenProps) => {
  const generatedId = useId();
  const id = externalId ?? generatedId;
  const labelId = `${id}-label`;
  const supportId = `${id}-support`;

  const isNumeric = characters === 'numeric';
  const isValidChar = (c: string) => (isNumeric ? NUMERIC : ALPHANUMERIC).test(c);
  const sanitize = (text: string) => text.split('').filter(isValidChar).slice(0, length);

  const [internal, setInternal] = useState<string[]>(() => sanitize(defaultValue));
  const refs = useRef<Array<HTMLInputElement | null>>([]);

  const chars = value !== undefined ? sanitize(value) : internal;

  const focusBox = (index: number) => {
    const target = refs.current[Math.min(Math.max(index, 0), length - 1)];
    target?.focus();
  };

  const commit = (next: string[]) => {
    const wasComplete = chars.length === length;
    if (value === undefined) setInternal(next);
    const joined = next.join('');
    onChange?.(joined);
    if (!wasComplete && next.length === length) onComplete?.(joined);
  };

  const handleChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const typed = e.target.value.split('').filter(isValidChar);
    if (typed.length === 0) return;
    // Em caixa já preenchida e sem seleção, o novo caractere é o último
    const char = typed[typed.length - 1];
    const position = Math.min(index, chars.length);
    const next = [...chars];
    next[position] = char;
    commit(next);
    focusBox(position + 1);
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    switch (e.key) {
      case 'Backspace': {
        e.preventDefault();
        if (index < chars.length) {
          const next = [...chars];
          next.splice(index, 1);
          commit(next);
          focusBox(index - 1);
        } else if (index > 0) {
          const next = [...chars];
          next.splice(index - 1, 1);
          commit(next);
          focusBox(index - 1);
        }
        break;
      }
      case 'ArrowLeft':
        e.preventDefault();
        focusBox(index - 1);
        break;
      case 'ArrowRight':
        e.preventDefault();
        focusBox(index + 1);
        break;
      case 'Home':
        e.preventDefault();
        focusBox(0);
        break;
      case 'End':
        e.preventDefault();
        focusBox(length - 1);
        break;
      default:
    }
  };

  const handlePaste = (index: number, e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = sanitize(e.clipboardData.getData('text'));
    if (pasted.length === 0) return;
    const position = Math.min(index, chars.length);
    const next = [...chars.slice(0, position), ...pasted].slice(0, length);
    commit(next);
    focusBox(next.length >= length ? length - 1 : next.length);
  };

  const state = isDisabled ? 'disabled' : isError ? 'error' : isSuccess ? 'success' : 'default';
  const unit = isNumeric ? 'dígito' : 'caractere';
  const describedBy = hasSupport && supportText ? supportId : undefined;

  return (
    <div
      className={[styles.wrapper, className].filter(Boolean).join(' ')}
      data-state={state}
    >
      {label && (
        <div className={styles.labelRow}>
          <span id={labelId} className={styles.label}>
            {label}
          </span>
          {hasTooltip && (
            <div className={styles.tooltipWrapper} role="tooltip" aria-label={tooltipText}>
              <Icon name="help-circle" size={16} color="currentColor" />
            </div>
          )}
        </div>
      )}

      <div
        id={id}
        role="group"
        aria-labelledby={label ? labelId : undefined}
        aria-label={label ? undefined : 'Código de verificação'}
        className={styles.row}
        {...rest}
      >
        {Array.from({ length }, (_, index) => (
          <input
            key={index}
            ref={(node) => {
              refs.current[index] = node;
            }}
            type="text"
            className={styles.box}
            value={chars[index] ?? ''}
            data-filled={chars[index] ? 'true' : undefined}
            inputMode={isNumeric ? 'numeric' : 'text'}
            autoComplete={index === 0 ? 'one-time-code' : 'off'}
            autoCapitalize="off"
            spellCheck={false}
            disabled={isDisabled}
            aria-label={`${unit} ${index + 1} de ${length}`}
            aria-invalid={isError ? true : undefined}
            aria-describedby={describedBy}
            onChange={(e) => handleChange(index, e)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={(e) => handlePaste(index, e)}
            onFocus={(e) => e.target.select()}
          />
        ))}
        {name && <input type="hidden" name={name} value={chars.join('')} />}
      </div>

      {hasSupport && supportText && (
        <p id={supportId} className={styles.supportText} role={isError ? 'alert' : undefined}>
          {supportText}
        </p>
      )}
    </div>
  );
};
