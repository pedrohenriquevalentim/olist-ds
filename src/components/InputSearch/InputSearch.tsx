import React, { useId, useRef, useState } from 'react';
import styles from './InputSearch.module.css';
import { Icon } from '../Icon';
import { ButtonIcon } from '../ButtonIcon';

export interface InputSearchProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size' | 'value' | 'defaultValue' | 'onChange'> {
  /** Texto do label acima do campo */
  label?: string;
  /** Placeholder exibido quando o campo está vazio */
  placeholder?: string;
  /** Exibe o texto de suporte abaixo do campo */
  support?: boolean;
  /** Texto de suporte */
  supportText?: string;
  /** Valor controlado do input. Se omitido, o campo funciona não controlado */
  value?: string;
  /** Valor inicial no modo não controlado */
  defaultValue?: string;
  /** Callback disparado ao digitar ou ao limpar com Escape */
  onChange?: (value: string) => void;
  /** Callback disparado ao acionar a busca (botão ou Enter) */
  onSearch?: (value: string) => void;
  /** Desabilita o campo */
  isDisabled?: boolean;
  className?: string;
}

export const InputSearch = ({
  label,
  placeholder = 'Buscar',
  support = false,
  supportText,
  value: controlledValue,
  defaultValue = '',
  onChange,
  onSearch,
  isDisabled = false,
  className,
  id: externalId,
  onKeyDown,
  'aria-label': ariaLabel,
  ...rest
}: InputSearchProps) => {
  const generatedId = useId();
  const inputId = externalId ?? generatedId;
  const inputRef = useRef<HTMLInputElement>(null);
  const [internalValue, setInternalValue] = useState(defaultValue);
  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : internalValue;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) setInternalValue(e.target.value);
    onChange?.(e.target.value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(e);
    if (e.defaultPrevented) return;
    if (e.key === 'Enter') {
      onSearch?.(value);
    }
    if (e.key === 'Escape') {
      if (!isControlled) setInternalValue('');
      onChange?.('');
      inputRef.current?.focus();
    }
  };

  const handleSearch = () => {
    onSearch?.(value);
  };

  return (
    <div role="search" className={[styles.wrapper, className].filter(Boolean).join(' ')}>
      {label && (
        <label
          htmlFor={inputId}
          className={[styles.label, isDisabled ? styles.labelDisabled : ''].filter(Boolean).join(' ')}
        >
          {label}
        </label>
      )}

      <div className={styles.inputBase}>
        <input
          {...rest}
          ref={inputRef}
          id={inputId}
          type="search"
          className={styles.input}
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          disabled={isDisabled}
          aria-label={ariaLabel ?? label ?? placeholder}
          autoComplete="off"
        />

        <ButtonIcon
          variant="tertiary"
          icon={<Icon name="search" size={16} color="currentColor" />}
          onClick={handleSearch}
          disabled={isDisabled}
          aria-label="Buscar"
        />
      </div>

      {support && supportText && (
        <p className={[styles.supportText, isDisabled ? styles.supportTextDisabled : ''].filter(Boolean).join(' ')}>
          {supportText}
        </p>
      )}
    </div>
  );
};
