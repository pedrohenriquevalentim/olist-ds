import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { Stepper } from './Stepper';
import type { StepperStep } from './Stepper';

const steps: StepperStep[] = [
  { title: 'Dados', description: 'Informações da loja' },
  { title: 'Endereço' },
  { title: 'Pagamento' },
  { title: 'Revisão' },
];

describe('Stepper', () => {
  describe('renderização', () => {
    it('renderiza uma ol com aria-label e uma li por etapa', () => {
      render(<Stepper aria-label="Progresso do cadastro" steps={steps} currentStep={1} />);
      const lista = screen.getByRole('list', { name: 'Progresso do cadastro' });
      expect(lista.tagName).toBe('OL');
      expect(screen.getAllByRole('listitem')).toHaveLength(4);
    });

    it('renderiza títulos e descrição', () => {
      render(<Stepper aria-label="Etapas" steps={steps} currentStep={0} />);
      expect(screen.getByText('Endereço')).toBeInTheDocument();
      expect(screen.getByText('Informações da loja')).toBeInTheDocument();
    });

    it('aceita ReactNode no título e na descrição', () => {
      render(
        <Stepper
          aria-label="Etapas"
          currentStep={0}
          steps={[{ title: <strong data-testid="titulo">Dados</strong>, description: <em data-testid="desc">Ajuda</em> }]}
        />,
      );
      expect(screen.getByTestId('titulo')).toBeInTheDocument();
      expect(screen.getByTestId('desc')).toBeInTheDocument();
    });

    it('repassa className e atributos nativos', () => {
      render(<Stepper aria-label="Etapas" steps={steps} currentStep={0} className="extra" data-testid="s" />);
      expect(screen.getByTestId('s')).toHaveClass('extra');
    });

    it('renderiza o ícone opcional (ReactNode) à esquerda do título', () => {
      render(
        <Stepper
          aria-label="Etapas"
          currentStep={0}
          steps={[{ title: 'Carrinho', icon: <svg data-testid="icone-etapa" /> }]}
        />,
      );
      expect(screen.getByTestId('icone-etapa')).toBeInTheDocument();
    });

    it('não renderiza conector após a última etapa', () => {
      render(<Stepper aria-label="Etapas" steps={steps} currentStep={0} />);
      const itens = screen.getAllByRole('listitem');
      expect(itens[0].children).toHaveLength(2);
      expect(itens[3].children).toHaveLength(1);
    });
  });

  describe('orientação', () => {
    it('é horizontal por padrão', () => {
      render(<Stepper aria-label="Etapas" steps={steps} currentStep={0} />);
      expect(screen.getByRole('list')).toHaveAttribute('data-orientation', 'horizontal');
    });

    it('aplica orientação vertical', () => {
      render(<Stepper aria-label="Etapas" steps={steps} currentStep={0} orientation="vertical" />);
      expect(screen.getByRole('list')).toHaveAttribute('data-orientation', 'vertical');
    });
  });

  describe('estados e acessibilidade', () => {
    it('deriva complete, active e upcoming do currentStep', () => {
      render(<Stepper aria-label="Etapas" steps={steps} currentStep={2} />);
      const itens = screen.getAllByRole('listitem');
      expect(itens.map((li) => li.getAttribute('data-status'))).toEqual([
        'complete',
        'complete',
        'active',
        'upcoming',
      ]);
    });

    it('marca somente a etapa atual com aria-current="step"', () => {
      render(<Stepper aria-label="Etapas" steps={steps} currentStep={1} />);
      const itens = screen.getAllByRole('listitem');
      expect(itens[1]).toHaveAttribute('aria-current', 'step');
      expect(document.querySelectorAll('[aria-current="step"]')).toHaveLength(1);
    });

    it('inclui texto oculto "concluída" e "atual"', () => {
      render(<Stepper aria-label="Etapas" steps={steps} currentStep={1} />);
      expect(screen.getByText('concluída')).toBeInTheDocument();
      expect(screen.getByText('atual')).toBeInTheDocument();
      expect(screen.getAllByText(/concluída|atual/)).toHaveLength(2);
    });

    it('mostra o número nas etapas atual e próximas e check nas concluídas', () => {
      render(<Stepper aria-label="Etapas" steps={steps} currentStep={1} />);
      expect(screen.queryByText('1')).not.toBeInTheDocument();
      expect(screen.getByText('2')).toBeInTheDocument();
      expect(screen.getByText('4')).toBeInTheDocument();
      expect(document.querySelectorAll('svg')).toHaveLength(1);
    });
  });

  describe('onStepClick', () => {
    it('não renderiza botões sem onStepClick', () => {
      render(<Stepper aria-label="Etapas" steps={steps} currentStep={2} />);
      expect(screen.queryAllByRole('button')).toHaveLength(0);
    });

    it('torna apenas as etapas concluídas botões com aria-label', () => {
      render(<Stepper aria-label="Etapas" steps={steps} currentStep={2} onStepClick={() => {}} />);
      expect(screen.getAllByRole('button')).toHaveLength(2);
      expect(screen.getByRole('button', { name: 'Ir para a etapa 1: Dados' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Ir para a etapa 2: Endereço' })).toBeInTheDocument();
    });

    it('chama onStepClick com o índice ao clicar', async () => {
      const onStepClick = vi.fn();
      render(<Stepper aria-label="Etapas" steps={steps} currentStep={2} onStepClick={onStepClick} />);
      await userEvent.click(screen.getByRole('button', { name: 'Ir para a etapa 2: Endereço' }));
      expect(onStepClick).toHaveBeenCalledWith(1);
    });

    it('permite acionar com Enter e Espaço', async () => {
      const onStepClick = vi.fn();
      render(<Stepper aria-label="Etapas" steps={steps} currentStep={2} onStepClick={onStepClick} />);
      await userEvent.tab();
      await userEvent.keyboard('{Enter}');
      await userEvent.tab();
      await userEvent.keyboard(' ');
      expect(onStepClick).toHaveBeenNthCalledWith(1, 0);
      expect(onStepClick).toHaveBeenNthCalledWith(2, 1);
    });
  });
});
