import React, { useId, useRef, useState } from 'react';
import styles from './Tabs.module.css';

export interface TabsItem {
  /** Identificador único da aba. */
  id: string;
  /** Rótulo da aba. */
  label: React.ReactNode;
  /** Slot opcional ao lado do rótulo, normalmente um Badge de contagem. */
  badge?: React.ReactNode;
  /** Desabilita somente esta aba. */
  disabled?: boolean;
  /** Conteúdo do painel associado à aba. Sem conteúdo, nenhum painel é renderizado. */
  content?: React.ReactNode;
}

export interface TabsProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** Abas exibidas (recomendado de 2 a 5). */
  items: TabsItem[];
  /** Id da aba ativa (modo controlado). */
  value?: string;
  /** Id da aba inicial (modo não controlado). Padrão: primeira aba habilitada. */
  defaultValue?: string;
  /** Callback disparado ao ativar uma aba. */
  onChange?: (id: string) => void;
  /** Como as abas são ativadas pelas setas: automático (ao focar) ou manual (Enter ou Space). */
  activationMode?: 'automatic' | 'manual';
  /** Nome acessível da lista de abas. */
  'aria-label'?: string;
}

export const Tabs = ({
  items,
  value,
  defaultValue,
  onChange,
  activationMode = 'automatic',
  className,
  'aria-label': ariaLabel,
  ...rest
}: TabsProps) => {
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const firstEnabled = items.findIndex((item) => !item.disabled);
  const [internalValue, setInternalValue] = useState<string | undefined>(
    defaultValue ?? items[firstEnabled]?.id,
  );
  const currentValue = value !== undefined ? value : internalValue;
  const selectedIndex = items.findIndex((item) => item.id === currentValue);
  // Roving tabindex: só a aba ativa (ou a primeira habilitada) entra na ordem de Tab.
  const tabbableIndex =
    selectedIndex >= 0 && !items[selectedIndex].disabled ? selectedIndex : firstEnabled;

  const tabId = (id: string) => `${baseId}-tab-${id}`;
  const panelId = (id: string) => `${baseId}-panel-${id}`;

  const activate = (index: number) => {
    const item = items[index];
    if (!item || item.disabled || item.id === currentValue) return;
    if (value === undefined) setInternalValue(item.id);
    onChange?.(item.id);
  };

  const focusTab = (index: number) => {
    if (index < 0 || items[index]?.disabled) return;
    tabRefs.current[index]?.focus();
    if (activationMode === 'automatic') activate(index);
  };

  const move = (from: number, step: 1 | -1) => {
    for (let i = 1; i <= items.length; i += 1) {
      const next = (from + step * i + items.length * i) % items.length;
      if (!items[next].disabled) {
        focusTab(next);
        return;
      }
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    switch (event.key) {
      case 'ArrowRight':
        event.preventDefault();
        move(index, 1);
        break;
      case 'ArrowLeft':
        event.preventDefault();
        move(index, -1);
        break;
      case 'Home':
        event.preventDefault();
        focusTab(items.findIndex((item) => !item.disabled));
        break;
      case 'End': {
        event.preventDefault();
        let last = items.length - 1;
        while (last >= 0 && items[last].disabled) last -= 1;
        focusTab(last);
        break;
      }
      case 'Enter':
      case ' ':
        // Ativa explicitamente (modo manual); activate ignora a aba já ativa.
        event.preventDefault();
        activate(index);
        break;
      default:
    }
  };

  return (
    <div className={[styles.root, className].filter(Boolean).join(' ')} {...rest}>
      <div role="tablist" aria-label={ariaLabel} className={styles.tablist}>
        {items.map((item, index) => {
          const selected = index === selectedIndex;
          return (
            <button
              key={item.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              id={tabId(item.id)}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={item.content !== undefined ? panelId(item.id) : undefined}
              disabled={item.disabled}
              tabIndex={index === tabbableIndex ? 0 : -1}
              className={[styles.tab, selected ? styles.tabSelected : undefined]
                .filter(Boolean)
                .join(' ')}
              onClick={() => activate(index)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              <span className={styles.label}>{item.label}</span>
              {item.badge && <span className={styles.badge}>{item.badge}</span>}
            </button>
          );
        })}
      </div>

      {items.map((item, index) =>
        item.content !== undefined ? (
          <div
            key={item.id}
            id={panelId(item.id)}
            role="tabpanel"
            aria-labelledby={tabId(item.id)}
            tabIndex={0}
            hidden={index !== selectedIndex}
            className={styles.panel}
          >
            {item.content}
          </div>
        ) : null,
      )}
    </div>
  );
};
