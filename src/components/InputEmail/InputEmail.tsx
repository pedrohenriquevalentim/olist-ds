import React, { useState } from 'react';
import { InputText } from '../InputText';
import type { InputTextProps } from '../InputText';

export interface InputEmailProps extends Omit<InputTextProps, 'type'> {
  /** Valida o formato do e-mail ao sair do campo (blur) */
  validateOnBlur?: boolean;
  /** Mensagem exibida quando o formato do e-mail é inválido */
  invalidMessage?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const InputEmail = ({
  autoComplete = 'email',
  inputMode = 'email',
  placeholder = 'nome@email.com',
  validateOnBlur = false,
  invalidMessage = 'Informe um e-mail válido',
  isError = false,
  hasSupport = false,
  supportText,
  onChange,
  onBlur,
  ...rest
}: InputEmailProps) => {
  const [hasValidationError, setHasValidationError] = useState(false);

  const handleChange = (value: string) => {
    setHasValidationError(false);
    onChange?.(value);
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    if (validateOnBlur) {
      const value = e.target.value.trim();
      setHasValidationError(value !== '' && !EMAIL_REGEX.test(value));
    }
    onBlur?.(e);
  };

  const showValidationError = validateOnBlur && hasValidationError && !isError;

  return (
    <InputText
      {...rest}
      type="email"
      autoComplete={autoComplete}
      inputMode={inputMode}
      placeholder={placeholder}
      isError={isError || showValidationError}
      hasSupport={showValidationError ? true : hasSupport}
      supportText={showValidationError ? invalidMessage : supportText}
      onChange={handleChange}
      onBlur={handleBlur}
    />
  );
};
