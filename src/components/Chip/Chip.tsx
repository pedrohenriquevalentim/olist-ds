import React from 'react';
import styles from './Chip.module.css';
import { Icon } from '../Icon';

export interface ChipProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  label: string;
  /** Ícone exibido quando o chip NÃO está selecionado (ex.: ícone de filtro). Opcional. */
  icon?: React.ReactNode;
  /** Ícone exibido quando o chip está selecionado. Padrão: check. */
  selectedIcon?: React.ReactNode;
  /** Reserva o espaço do ícone mesmo sem ícone visível, evitando mudar a largura ao alternar a seleção. */
  reserveIconSpace?: boolean;
  isSelected?: boolean;
  isDisabled?: boolean;
  onChange?: (isSelected: boolean) => void;
}

export const Chip = ({
  label,
  icon,
  selectedIcon,
  reserveIconSpace = false,
  isSelected = false,
  isDisabled = false,
  onChange,
  className,
  onClick,
  ...rest
}: ChipProps) => {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!isDisabled) {
      onChange?.(!isSelected);
      onClick?.(e);
    }
  };

  const iconContent = isSelected
    ? (selectedIcon ?? <Icon name="check" size={16} />)
    : icon;
  const hasIconSlot = isSelected || icon != null || reserveIconSpace;

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={isSelected}
      aria-label={label}
      aria-disabled={isDisabled}
      disabled={isDisabled}
      data-selected={isSelected ? 'true' : undefined}
      data-has-icon={hasIconSlot ? 'true' : undefined}
      className={[styles.chip, className].filter(Boolean).join(' ')}
      onClick={handleClick}
      {...rest}
    >
      {hasIconSlot && (
        <span className={styles.iconSlot} aria-hidden="true">
          {iconContent}
        </span>
      )}
      <span className={styles.label}>{label}</span>
    </button>
  );
};
