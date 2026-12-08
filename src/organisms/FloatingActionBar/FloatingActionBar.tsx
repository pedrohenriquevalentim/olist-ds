import React from 'react';
import styles from './FloatingActionBar.module.css';
import { Button } from '../../components/Button';
import { ButtonIcon } from '../../components/ButtonIcon';
import { Icon } from '../../components/Icon';

export type FloatingActionBarMode = 'selecao' | 'alteracoes';

export interface FloatingActionBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Contexto da barra: ações sobre itens selecionados ou alterações pendentes. */
  mode?: FloatingActionBarMode;
  /** Rótulo acessível da região. */
  'aria-label'?: string;
  /** Modo `selecao`: quantidade de itens marcados. */
  selectedCount?: number;
  /** Modo `selecao`: ações em massa (Buttons size small). */
  actions?: React.ReactNode;
  /** Modo `selecao`: ações extras, como um ButtonIcon com menu. */
  moreActions?: React.ReactNode;
  /** Modo `selecao`: quando informado, exibe o botão de limpar a seleção. */
  onClear?: () => void;
  /** Modo `selecao`: rótulo acessível do botão de limpar. */
  clearLabel?: string;
  /** Modo `alteracoes`: texto do aviso. */
  message?: string;
  /** Modo `alteracoes`: chamado ao descartar. */
  onDiscard?: () => void;
  /** Modo `alteracoes`: chamado ao salvar. */
  onSave?: () => void;
  /** Modo `alteracoes`: rótulo do botão de descartar. */
  discardLabel?: string;
  /** Modo `alteracoes`: rótulo do botão de salvar. */
  saveLabel?: string;
}

export const FloatingActionBar = ({
  mode = 'selecao',
  selectedCount = 0,
  actions,
  moreActions,
  onClear,
  clearLabel = 'Limpar seleção',
  message = 'Alterações não salvas',
  onDiscard,
  onSave,
  discardLabel = 'Descartar',
  saveLabel = 'Salvar',
  className,
  'aria-label': ariaLabel,
  ...rest
}: FloatingActionBarProps) => {
  const contador = `${selectedCount} ${selectedCount === 1 ? 'selecionado' : 'selecionados'}`;

  return (
    <div
      role="region"
      aria-label={ariaLabel ?? (mode === 'selecao' ? 'Ações da seleção' : 'Alterações pendentes')}
      className={[styles.bar, className].filter(Boolean).join(' ')}
      {...rest}
    >
      {mode === 'selecao' ? (
        <>
          <span className={styles.text} aria-live="polite">
            {contador}
          </span>
          {actions}
          {moreActions}
          {onClear && (
            <ButtonIcon
              variant="secondary"
              size="small"
              aria-label={clearLabel}
              icon={<Icon name="close" size={16} color="currentColor" />}
              onClick={onClear}
            />
          )}
        </>
      ) : (
        <>
          <span className={styles.text} aria-live="polite">
            {message}
          </span>
          <Button variant="secondary" size="small" label={discardLabel} onClick={onDiscard} />
          <Button variant="primary" size="small" label={saveLabel} onClick={onSave} />
        </>
      )}
    </div>
  );
};
