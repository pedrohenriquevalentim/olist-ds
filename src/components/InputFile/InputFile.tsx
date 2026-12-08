import React, { useId, useRef, useState } from 'react';
import styles from './InputFile.module.css';
import { Icon } from '../Icon';
import { ButtonIcon } from '../ButtonIcon';

export type InputFileErrorReason = 'tipo' | 'tamanho';

export interface InputFileProps {
  /** Texto do label acima da área de envio */
  label?: string;
  /** Texto exibido enquanto nenhum arquivo foi escolhido */
  placeholder?: string;
  /** Exibe o texto de apoio abaixo da área (formatos aceitos e tamanho máximo) */
  hasSupport?: boolean;
  /** Texto de apoio */
  supportText?: string;
  /** Exibe ícone de tooltip ao lado do label */
  hasTooltip?: boolean;
  /** Texto do tooltip */
  tooltipText?: string;
  /** Formatos aceitos, no mesmo formato do atributo `accept` nativo (ex.: ".pdf,image/*") */
  accept?: string;
  /** Tamanho máximo do arquivo, em bytes */
  maxSize?: number;
  /** Arquivo controlado (use `null` para vazio) */
  value?: File | null;
  /** Arquivo inicial no modo não controlado */
  defaultValue?: File | null;
  /** Disparado ao anexar (File) ou remover (null) o arquivo */
  onChange?: (file: File | null) => void;
  /** Disparado quando o arquivo é recusado por formato ('tipo') ou tamanho ('tamanho') */
  onError?: (motivo: InputFileErrorReason) => void;
  /** Estado de erro — sobrepõe estilos de borda, fundo e apoio */
  isError?: boolean;
  /** Desabilita o campo */
  isDisabled?: boolean;
  /** Ícone padrão (ReactNode) */
  icon?: React.ReactNode;
  /** Ícone do estado preenchido (ReactNode) */
  filledIcon?: React.ReactNode;
  /** Ícone do estado de erro (ReactNode) */
  errorIcon?: React.ReactNode;
  /** Nome acessível do botão que remove o arquivo */
  removeLabel?: string;
  className?: string;
  id?: string;
  name?: string;
}

const formatSize = (bytes: number): string => {
  if (bytes >= 1024 * 1024) return `${Number((bytes / (1024 * 1024)).toFixed(1))} MB`;
  if (bytes >= 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${bytes} B`;
};

const matchesAccept = (file: File, accept?: string): boolean => {
  if (!accept || !accept.trim()) return true;
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  return accept
    .split(',')
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean)
    .some((item) => {
      if (item.startsWith('.')) return name.endsWith(item);
      if (item.endsWith('/*')) return type.startsWith(item.slice(0, -1));
      return type === item;
    });
};

export const InputFile = ({
  label,
  placeholder = 'arraste o arquivo ou clique aqui',
  hasSupport = false,
  supportText,
  hasTooltip = false,
  tooltipText = 'tooltip text',
  accept,
  maxSize,
  value,
  defaultValue = null,
  onChange,
  onError,
  isError = false,
  isDisabled = false,
  icon,
  filledIcon,
  errorIcon,
  removeLabel = 'Remover arquivo',
  className,
  id: externalId,
  name,
}: InputFileProps) => {
  const generatedId = useId();
  const baseId = externalId ?? generatedId;
  const supportId = `${baseId}-support`;
  const labelId = `${baseId}-label`;

  const inputRef = useRef<HTMLInputElement>(null);
  const zoneRef = useRef<HTMLDivElement>(null);

  const isControlled = value !== undefined;
  const [internalFile, setInternalFile] = useState<File | null>(defaultValue);
  const file = isControlled ? value : internalFile;

  const [rejected, setRejected] = useState<{ name: string; reason: InputFileErrorReason } | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  const rejectionMessage = rejected
    ? rejected.reason === 'tipo'
      ? 'Formato de arquivo não aceito.'
      : `O arquivo excede o tamanho máximo de ${formatSize(maxSize ?? 0)}.`
    : null;

  const hasError = isError || rejected !== null;
  const state = isDisabled ? 'disabled' : hasError ? 'error' : file ? 'filled' : 'default';
  const shownName = rejected ? rejected.name : file?.name;
  const text = shownName ?? placeholder;

  const message = rejectionMessage ?? (hasSupport ? supportText : undefined);
  const describedBy = message ? supportId : undefined;

  const commit = (next: File | null) => {
    if (!isControlled) setInternalFile(next);
    onChange?.(next);
  };

  const handleFile = (candidate: File | undefined) => {
    if (!candidate || isDisabled) return;
    let reason: InputFileErrorReason | null = null;
    if (!matchesAccept(candidate, accept)) reason = 'tipo';
    else if (maxSize !== undefined && candidate.size > maxSize) reason = 'tamanho';

    if (reason) {
      setRejected({ name: candidate.name, reason });
      setAnnouncement('');
      onError?.(reason);
      return;
    }
    setRejected(null);
    setAnnouncement(`${candidate.name} anexado`);
    commit(candidate);
  };

  const openPicker = () => {
    if (!isDisabled) inputRef.current?.click();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFile(e.target.files?.[0]);
    e.target.value = '';
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openPicker();
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    if (isDisabled) return;
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleFile(e.dataTransfer.files?.[0]);
  };

  const handleRemove = () => {
    setRejected(null);
    setAnnouncement('');
    commit(null);
    zoneRef.current?.focus();
  };

  const defaultIcon = icon ?? <Icon name="upload" size={16} color="currentColor" />;
  const doneIcon = filledIcon ?? <Icon name="check" size={16} color="currentColor" />;
  const failIcon = errorIcon ?? <Icon name="close" size={16} color="currentColor" />;
  const currentIcon = state === 'error' ? failIcon : state === 'filled' ? doneIcon : defaultIcon;

  const canRemove = file !== null && !rejected && !isDisabled;

  return (
    <div
      className={[styles.wrapper, className].filter(Boolean).join(' ')}
      data-state={state}
    >
      {label && (
        <div className={styles.labelRow}>
          <label id={labelId} htmlFor={`${baseId}-input`} className={styles.label}>
            {label}
          </label>
          {hasTooltip && (
            <div className={styles.tooltipWrapper} role="tooltip" aria-label={tooltipText}>
              <Icon name="help-circle" size={16} color="currentColor" />
            </div>
          )}
        </div>
      )}

      <div className={styles.field}>
        <div
          ref={zoneRef}
          id={baseId}
          className={styles.dropzone}
          role="button"
          tabIndex={isDisabled ? -1 : 0}
          aria-disabled={isDisabled || undefined}
          aria-invalid={hasError ? true : undefined}
          aria-labelledby={label ? labelId : undefined}
          aria-label={label ? undefined : placeholder}
          aria-describedby={describedBy}
          data-dragging={isDragging || undefined}
          onClick={openPicker}
          onKeyDown={handleKeyDown}
          onDragOver={handleDragOver}
          onDragEnter={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <span className={styles.icon} aria-hidden="true">
            {currentIcon}
          </span>
          <span className={styles.text}>{text}</span>
        </div>

        {canRemove && (
          <span className={styles.remove}>
            <ButtonIcon
              variant="tertiary"
              size="small"
              aria-label={removeLabel}
              icon={<Icon name="close" size={16} color="currentColor" />}
              onClick={handleRemove}
            />
          </span>
        )}

        <input
          ref={inputRef}
          id={`${baseId}-input`}
          className={styles.nativeInput}
          type="file"
          name={name}
          accept={accept}
          disabled={isDisabled}
          tabIndex={-1}
          aria-hidden="true"
          onChange={handleInputChange}
        />
      </div>

      {message && (
        <p
          id={supportId}
          className={styles.supportText}
          role={hasError ? 'alert' : undefined}
        >
          {message}
        </p>
      )}

      <span className={styles.visuallyHidden} aria-live="polite" role="status">
        {announcement}
      </span>
    </div>
  );
};
