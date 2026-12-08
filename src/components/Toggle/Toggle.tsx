import React, { useId } from 'react';
import styles from './Toggle.module.css';

export interface ToggleProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** Texto exibido ao lado do controle. Sem label, passe `aria-label` para o nome acessível. */
  label?: string;
}

export const Toggle = ({
  label,
  checked,
  defaultChecked,
  disabled = false,
  className,
  id,
  onChange,
  onKeyDown,
  ...rest
}: ToggleProps) => {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [internalChecked, setInternalChecked] = React.useState(Boolean(defaultChecked));
  const isControlled = checked !== undefined;
  const isChecked = isControlled ? checked : internalChecked;

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) setInternalChecked(event.target.checked);
    onChange?.(event);
  };

  // Space já alterna nativamente; Enter é tratado aqui para seguir o padrão de switch.
  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    if (event.key === 'Enter') {
      event.preventDefault();
      inputRef.current?.click();
    }
  };

  return (
    <label
      className={[styles.wrapper, disabled ? styles.wrapperDisabled : undefined, className]
        .filter(Boolean)
        .join(' ')}
      htmlFor={inputId}
    >
      <span className={styles.toggle}>
        {/* Input nativo visualmente oculto — mantém semântica e foco por teclado */}
        <input
          ref={inputRef}
          type="checkbox"
          role="switch"
          id={inputId}
          className={styles.input}
          checked={isChecked}
          disabled={disabled}
          aria-checked={isChecked}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          {...rest}
        />
        <span className={styles.control} aria-hidden="true">
          <span className={styles.dot} />
        </span>
      </span>

      {label !== undefined && <span className={styles.labelText}>{label}</span>}
    </label>
  );
};
