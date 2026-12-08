import React, { createContext, useContext, useId, useState } from 'react';
import styles from './RadioButton.module.css';

type RadioSize = 'small' | 'medium' | 'big';

interface RadioGroupContextValue {
  name: string;
  value: string | undefined;
  disabled: boolean;
  size: RadioSize | undefined;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

/* ============================
   RadioButton
   ============================ */

export interface RadioButtonProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** Texto exibido ao lado do botão de opção. */
  label?: string;
  /** Altura da área clicável: small 32px, medium 36px, big 40px. A caixa continua com 16px. */
  size?: RadioSize;
}

export const RadioButton = ({
  label,
  size,
  disabled,
  className,
  id,
  name,
  value,
  checked,
  onChange,
  ...rest
}: RadioButtonProps) => {
  const group = useContext(RadioGroupContext);
  const generatedId = useId();
  const inputId = id ?? generatedId;

  const resolvedSize: RadioSize = size ?? group?.size ?? 'small';
  const isDisabled = Boolean(disabled ?? group?.disabled);

  // Dentro de um grupo, nome, seleção e mudança vêm do RadioGroup.
  const groupProps = group
    ? {
        name: group.name,
        checked: group.value !== undefined && group.value === String(value),
        onChange: (event: React.ChangeEvent<HTMLInputElement>) => {
          onChange?.(event);
          group.onChange(event);
        },
      }
    : { name, checked, onChange };

  return (
    <label
      className={[
        styles.wrapper,
        resolvedSize === 'medium' ? styles.sizeMedium : undefined,
        resolvedSize === 'big' ? styles.sizeBig : undefined,
        isDisabled ? styles.wrapperDisabled : undefined,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      htmlFor={inputId}
    >
      <span className={styles.boxArea}>
        {/* Input nativo visualmente oculto — mantém semântica, foco e setas do radio */}
        <input
          type="radio"
          id={inputId}
          className={styles.input}
          disabled={isDisabled}
          value={value}
          {...rest}
          {...groupProps}
        />
        <span className={styles.box} aria-hidden="true" />
      </span>

      {label !== undefined && <span className={styles.labelText}>{label}</span>}
    </label>
  );
};

/* ============================
   RadioGroup
   ============================ */

export interface RadioGroupProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** Legenda do grupo (nome acessível do radiogroup). */
  legend?: string;
  /** Nome compartilhado pelos inputs. Gerado automaticamente quando omitido. */
  name?: string;
  /** Valor selecionado (modo controlado). */
  value?: string;
  /** Valor inicial (modo não controlado). */
  defaultValue?: string;
  /** Callback disparado ao selecionar uma opção. */
  onChange?: (value: string, event: React.ChangeEvent<HTMLInputElement>) => void;
  /** Desabilita todas as opções do grupo. */
  disabled?: boolean;
  /** Tamanho aplicado às opções que não definem o próprio. */
  size?: RadioSize;
  children: React.ReactNode;
}

export const RadioGroup = ({
  legend,
  name,
  value,
  defaultValue,
  onChange,
  disabled = false,
  size,
  className,
  children,
  ...rest
}: RadioGroupProps) => {
  const generatedName = useId();
  const legendId = useId();
  const [internalValue, setInternalValue] = useState<string | undefined>(defaultValue);
  const currentValue = value !== undefined ? value : internalValue;

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (value === undefined) setInternalValue(event.target.value);
    onChange?.(event.target.value, event);
  };

  return (
    <RadioGroupContext.Provider
      value={{
        name: name ?? generatedName,
        value: currentValue,
        disabled,
        size,
        onChange: handleChange,
      }}
    >
      <div
        role="radiogroup"
        aria-labelledby={legend ? legendId : undefined}
        aria-disabled={disabled || undefined}
        className={[styles.group, className].filter(Boolean).join(' ')}
        {...rest}
      >
        {legend && (
          <span id={legendId} className={styles.legend}>
            {legend}
          </span>
        )}
        {children}
      </div>
    </RadioGroupContext.Provider>
  );
};
