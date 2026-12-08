import React from 'react';
import { Icon } from '../Icon';
import styles from './Stepper.module.css';

export interface StepperStep {
  /** Título da etapa. Sempre obrigatório: a etapa nunca é identificada só por número ou cor. */
  title: React.ReactNode;
  /** Texto de apoio opcional exibido abaixo do título. */
  description?: React.ReactNode;
  /** Ícone opcional exibido à esquerda do título (16px, herda a cor via currentColor). */
  icon?: React.ReactNode;
}

export interface StepperProps extends React.OlHTMLAttributes<HTMLOListElement> {
  /** Direção da lista de etapas. */
  orientation?: 'horizontal' | 'vertical';
  /** Etapas do fluxo, em ordem. */
  steps: StepperStep[];
  /** Índice (a partir de 0) da etapa atual. Antes dela: concluídas; depois: próximas. */
  currentStep: number;
  /** Quando informado, etapas concluídas viram botões e disparam o callback com o índice. */
  onStepClick?: (index: number) => void;
}

type StepStatus = 'complete' | 'active' | 'upcoming';

const statusClass: Record<StepStatus, string> = {
  complete: styles.complete,
  active: styles.active,
  upcoming: styles.upcoming,
};

export const Stepper = ({
  orientation = 'horizontal',
  steps,
  currentStep,
  onStepClick,
  className,
  ...rest
}: StepperProps) => {
  const classes = [
    styles.stepper,
    orientation === 'vertical' ? styles.vertical : styles.horizontal,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <ol className={classes} data-orientation={orientation} {...rest}>
      {steps.map((step, index) => {
        const status: StepStatus =
          index < currentStep ? 'complete' : index === currentStep ? 'active' : 'upcoming';
        const isLast = index === steps.length - 1;
        const clickable = status === 'complete' && typeof onStepClick === 'function';

        const body = (
          <>
            <span className={`${styles.counter} ${statusClass[status]}`} aria-hidden="true">
              {status === 'complete' ? (
                <Icon name="check" size={16} />
              ) : (
                <span className={styles.counterNumber}>{index + 1}</span>
              )}
            </span>
            <span className={styles.content}>
              <span className={styles.titleRow}>
                {step.icon !== undefined && step.icon !== null && (
                  <span className={styles.titleIcon} aria-hidden="true">
                    {step.icon}
                  </span>
                )}
                <span className={`${styles.title} ${statusClass[status]}`}>
                  {step.title}
                  {status === 'complete' && <span className={styles.srOnly}> concluída</span>}
                  {status === 'active' && <span className={styles.srOnly}> atual</span>}
                </span>
              </span>
              {step.description !== undefined && step.description !== null && (
                <span className={styles.description}>{step.description}</span>
              )}
            </span>
          </>
        );

        return (
          <li
            key={index}
            className={`${styles.item} ${isLast ? styles.itemLast : ''}`.trim()}
            aria-current={status === 'active' ? 'step' : undefined}
            data-status={status}
          >
            {clickable ? (
              <button
                type="button"
                className={`${styles.step} ${styles.stepButton}`}
                aria-label={
                  typeof step.title === 'string'
                    ? `Ir para a etapa ${index + 1}: ${step.title}`
                    : `Ir para a etapa ${index + 1}`
                }
                onClick={() => onStepClick(index)}
              >
                {body}
              </button>
            ) : (
              <div className={styles.step}>{body}</div>
            )}
            {!isLast && <span className={styles.connector} aria-hidden="true" />}
          </li>
        );
      })}
    </ol>
  );
};
