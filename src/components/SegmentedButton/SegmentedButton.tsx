import React, { useId, useRef, useState } from 'react';
import styles from './SegmentedButton.module.css';

export interface SegmentedButtonOption {
  /** Valor único da opção. */
  value: string;
  /** Texto exibido no segmento. */
  label: string;
  /** Ícone opcional. A cor vem do texto do segmento (currentColor). */
  icon?: React.ReactNode;
  /** Desabilita somente esta opção. */
  disabled?: boolean;
}

export interface SegmentedButtonProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** Opções do grupo (de 2 a 4). */
  options: SegmentedButtonOption[];
  /** Valor selecionado (modo controlado). */
  value?: string;
  /** Valor inicial (modo não controlado). */
  defaultValue?: string;
  /** Callback disparado ao selecionar uma opção. */
  onChange?: (value: string) => void;
  /** Rótulo do grupo, também usado como nome acessível. */
  label?: string;
  /** Posição do rótulo: ao lado (horizontal) ou acima do controle (vertical). */
  labelPosition?: 'horizontal' | 'vertical';
  /** Slot ao lado do rótulo, normalmente um ícone de ajuda com Tooltip. */
  tooltip?: React.ReactNode;
  /** Desabilita todo o grupo. */
  disabled?: boolean;
  /** Nome do grupo, repassado como atributo data-name do radiogroup. */
  name?: string;
}

export const SegmentedButton = ({
  options,
  value,
  defaultValue,
  onChange,
  label,
  labelPosition = 'horizontal',
  tooltip,
  disabled = false,
  name,
  className,
  onKeyDown,
  ...rest
}: SegmentedButtonProps) => {
  const labelId = useId();
  const [internalValue, setInternalValue] = useState<string | undefined>(defaultValue);
  const segmentRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const currentValue = value !== undefined ? value : internalValue;

  const isOptionDisabled = (index: number) => disabled || Boolean(options[index]?.disabled);

  const select = (index: number) => {
    const option = options[index];
    if (!option || isOptionDisabled(index)) return;
    if (value === undefined) setInternalValue(option.value);
    onChange?.(option.value);
  };

  const selectedIndex = options.findIndex((option) => option.value === currentValue);
  const firstEnabled = options.findIndex((_, index) => !isOptionDisabled(index));
  // Roving tabindex: só o segmento ativo (ou o primeiro habilitado) entra na ordem de Tab.
  const tabbableIndex =
    selectedIndex >= 0 && !isOptionDisabled(selectedIndex) ? selectedIndex : firstEnabled;

  const move = (from: number, step: 1 | -1) => {
    for (let i = 1; i <= options.length; i += 1) {
      const next = (from + step * i + options.length * i) % options.length;
      if (!isOptionDisabled(next)) {
        segmentRefs.current[next]?.focus();
        select(next);
        return;
      }
    }
  };

  const goTo = (index: number) => {
    if (index < 0 || isOptionDisabled(index)) return;
    segmentRefs.current[index]?.focus();
    select(index);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        event.preventDefault();
        move(index, 1);
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        event.preventDefault();
        move(index, -1);
        break;
      case 'Home':
        event.preventDefault();
        goTo(options.findIndex((_, i) => !isOptionDisabled(i)));
        break;
      case 'End': {
        event.preventDefault();
        let last = options.length - 1;
        while (last >= 0 && isOptionDisabled(last)) last -= 1;
        goTo(last);
        break;
      }
      case ' ':
        event.preventDefault();
        select(index);
        break;
      default:
    }
  };

  return (
    <div
      className={[
        styles.root,
        labelPosition === 'vertical' ? styles.vertical : undefined,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      onKeyDown={onKeyDown}
      {...rest}
    >
      {(label !== undefined || tooltip) && (
        <div className={styles.labelArea}>
          {label !== undefined && (
            <span id={labelId} className={styles.label}>
              {label}
            </span>
          )}
          {tooltip && <span className={styles.tooltip}>{tooltip}</span>}
        </div>
      )}

      <div
        role="radiogroup"
        aria-labelledby={label !== undefined ? labelId : undefined}
        aria-disabled={disabled || undefined}
        data-name={name}
        className={styles.control}
      >
        {options.map((option, index) => {
          const checked = index === selectedIndex;
          const optionDisabled = isOptionDisabled(index);
          return (
            <button
              key={option.value}
              ref={(node) => {
                segmentRefs.current[index] = node;
              }}
              type="button"
              role="radio"
              aria-checked={checked}
              disabled={optionDisabled}
              tabIndex={index === tabbableIndex ? 0 : -1}
              className={[styles.segment, checked ? styles.segmentSelected : undefined]
                .filter(Boolean)
                .join(' ')}
              onClick={() => select(index)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              {option.icon && (
                <span className={styles.icon} aria-hidden="true">
                  {option.icon}
                </span>
              )}
              <span className={styles.segmentLabel} data-label={option.label}>
                {option.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
