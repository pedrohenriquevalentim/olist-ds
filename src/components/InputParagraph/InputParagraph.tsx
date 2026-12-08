import React, { useId, useState } from 'react';
import styles from './InputParagraph.module.css';
import { Icon } from '../Icon';

export interface InputParagraphProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'onChange' | 'value' | 'rows' | 'maxLength' | 'disabled'> {
  /** Texto do label acima do campo */
  label?: string;
  /** Placeholder exibido quando o campo está vazio */
  placeholder?: string;
  /** Quantidade de linhas visíveis — define a altura do campo (2, 3, 4 ou 5) */
  rows?: 2 | 3 | 4 | 5;
  /** Limite de caracteres. Não bloqueia a digitação nem a colagem: ao exceder, o campo entra em erro */
  maxLength?: number;
  /** Exibe o contador `usado/limite` (requer maxLength) */
  hasCounter?: boolean;
  /** Exibe o texto de suporte abaixo do campo */
  hasSupport?: boolean;
  /** Texto de suporte */
  supportText?: string;
  /** Exibe ícone de tooltip ao lado do label */
  hasTooltip?: boolean;
  /** Texto do tooltip */
  tooltipText?: string;
  /** Estado de sucesso — sobrepõe estilos de borda e suporte */
  isSuccess?: boolean;
  /** Estado de erro — sobrepõe estilos de borda e suporte */
  isError?: boolean;
  /** Desabilita o campo */
  isDisabled?: boolean;
  /** Valor controlado */
  value?: string;
  /** Callback disparado ao digitar */
  onChange?: (value: string) => void;
  className?: string;
}

const NEAR_LIMIT_RATIO = 0.9;

export const InputParagraph = ({
  label,
  placeholder = 'Placeholder text',
  rows = 2,
  maxLength,
  hasCounter = false,
  hasSupport = false,
  supportText,
  hasTooltip = false,
  tooltipText = 'tooltip text',
  isSuccess = false,
  isError = false,
  isDisabled = false,
  value,
  onChange,
  className,
  id: externalId,
  defaultValue,
  ...rest
}: InputParagraphProps) => {
  const generatedId = useId();
  const fieldId = externalId ?? generatedId;
  const supportId = `${fieldId}-support`;
  const counterId = `${fieldId}-counter`;

  const [internalLength, setInternalLength] = useState(
    () => String(defaultValue ?? '').length,
  );

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInternalLength(e.target.value.length);
    onChange?.(e.target.value);
  };

  const showCounter = hasCounter && maxLength !== undefined && !isDisabled;
  const used = value !== undefined ? value.length : internalLength;
  const exceeded = maxLength !== undefined && used > maxLength;
  const nearLimit = maxLength !== undefined && used >= Math.ceil(maxLength * NEAR_LIMIT_RATIO);
  const hasError = isError || (showCounter && exceeded);

  // Mensagem anunciada só muda ao cruzar marcos (90% e excedido), nunca a cada tecla
  const announcement = !showCounter
    ? ''
    : exceeded
      ? 'Limite de caracteres excedido'
      : nearLimit
        ? 'Você atingiu 90% do limite de caracteres'
        : '';

  const state = isDisabled ? 'disabled' : hasError ? 'error' : isSuccess ? 'success' : 'default';

  const describedBy = [
    hasSupport && supportText ? supportId : null,
    showCounter ? counterId : null,
  ]
    .filter(Boolean)
    .join(' ') || undefined;

  const valueProps = value !== undefined ? { value } : { defaultValue };

  return (
    <div
      className={[styles.wrapper, className].filter(Boolean).join(' ')}
      data-state={state}
    >
      {label && (
        <div className={styles.labelRow}>
          <label htmlFor={fieldId} className={styles.label}>
            {label}
          </label>
          {hasTooltip && (
            <div className={styles.tooltipWrapper} role="tooltip" aria-label={tooltipText}>
              <Icon name="help-circle" size={16} color="currentColor" />
            </div>
          )}
        </div>
      )}

      <div className={`${styles.inputBase} ${styles[`rows${rows}`]}`}>
        <textarea
          id={fieldId}
          className={styles.textarea}
          placeholder={placeholder}
          rows={rows}
          onChange={handleChange}
          disabled={isDisabled}
          aria-label={label ?? placeholder}
          aria-invalid={hasError ? true : undefined}
          aria-describedby={describedBy}
          {...valueProps}
          {...rest}
        />
      </div>

      {((hasSupport && supportText) || showCounter) && (
        <div className={styles.footer}>
          {hasSupport && supportText ? (
            <p
              id={supportId}
              className={styles.supportText}
              role={hasError ? 'alert' : undefined}
            >
              {supportText}
            </p>
          ) : (
            <span />
          )}
          {showCounter && (
            <>
              <span id={counterId} className={styles.counter} aria-hidden="true">
                {used}/{maxLength}
              </span>
              <span className={styles.visuallyHidden} aria-live="polite">
                {announcement}
              </span>
            </>
          )}
        </div>
      )}
    </div>
  );
};
