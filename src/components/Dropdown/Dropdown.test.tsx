import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { Dropdown } from './Dropdown';
import type { DropdownOption } from './Dropdown';

const options: DropdownOption[] = [
  { value: 'recentes', label: 'Mais recentes' },
  { value: 'antigos', label: 'Mais antigos' },
  { value: 'bloqueado', label: 'Indisponível', disabled: true },
  { value: 'maior', label: 'Maior valor' },
];

const ChevronMock = (
  <svg data-testid="chevron-icon" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M4 6l4 4 4-4" />
  </svg>
);
const CheckMock = (
  <svg data-testid="check-icon" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3 8l4 4 6-6" />
  </svg>
);

const getTrigger = () => screen.getByRole('combobox', { name: 'Ordenar por' });

describe('Dropdown', () => {
  describe('renderização', () => {
    it('renderiza o gatilho com placeholder padrão', () => {
      render(<Dropdown aria-label="Ordenar por" options={options} />);
      expect(getTrigger()).toHaveTextContent('Selecionar');
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });

    it('renderiza placeholder customizado', () => {
      render(<Dropdown aria-label="Ordenar por" options={options} placeholder="Ordenar" />);
      expect(getTrigger()).toHaveTextContent('Ordenar');
    });

    it('aplica className e repassa atributos nativos ao wrapper', () => {
      const { container } = render(
        <Dropdown aria-label="Ordenar por" options={options} className="extra" data-testid="wrap" />,
      );
      expect(container.firstChild).toHaveClass('extra');
      expect(screen.getByTestId('wrap')).toBeInTheDocument();
    });

    it('abre a lista ao clicar', async () => {
      render(<Dropdown aria-label="Ordenar por" options={options} />);
      await userEvent.click(getTrigger());
      expect(screen.getAllByRole('option')).toHaveLength(4);
    });
  });

  describe('ARIA', () => {
    it('gatilho tem role combobox e atributos de popup', async () => {
      render(<Dropdown aria-label="Ordenar por" options={options} />);
      const trigger = getTrigger();
      expect(trigger).toHaveAttribute('aria-haspopup', 'listbox');
      expect(trigger).toHaveAttribute('aria-expanded', 'false');
      expect(trigger).not.toHaveAttribute('aria-controls');
      await userEvent.click(trigger);
      expect(trigger).toHaveAttribute('aria-expanded', 'true');
      expect(trigger).toHaveAttribute('aria-controls', screen.getByRole('listbox').id);
    });

    it('single: listbox sem aria-multiselectable e itens com aria-selected', async () => {
      render(<Dropdown aria-label="Ordenar por" options={options} defaultValue="antigos" />);
      await userEvent.click(getTrigger());
      expect(screen.getByRole('listbox')).not.toHaveAttribute('aria-multiselectable');
      expect(screen.getByRole('option', { name: 'Mais antigos' })).toHaveAttribute('aria-selected', 'true');
      expect(screen.getByRole('option', { name: 'Mais recentes' })).toHaveAttribute('aria-selected', 'false');
    });

    it('multi: listbox com aria-multiselectable', async () => {
      render(<Dropdown aria-label="Ordenar por" variant="multi" options={options} />);
      await userEvent.click(getTrigger());
      expect(screen.getByRole('listbox')).toHaveAttribute('aria-multiselectable', 'true');
    });

    it('opção desabilitada tem aria-disabled', async () => {
      render(<Dropdown aria-label="Ordenar por" options={options} />);
      await userEvent.click(getTrigger());
      expect(screen.getByRole('option', { name: 'Indisponível' })).toHaveAttribute('aria-disabled', 'true');
    });
  });

  describe('variante single', () => {
    it('seleciona, chama onChange com string, fecha e mostra o rótulo', async () => {
      const onChange = vi.fn();
      render(<Dropdown aria-label="Ordenar por" options={options} onChange={onChange} />);
      await userEvent.click(getTrigger());
      await userEvent.click(screen.getByRole('option', { name: 'Maior valor' }));
      expect(onChange).toHaveBeenCalledWith('maior');
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
      expect(getTrigger()).toHaveTextContent('Maior valor');
      expect(getTrigger()).toHaveFocus();
    });

    it('modo controlado exibe o value e não muda sozinho', async () => {
      render(<Dropdown aria-label="Ordenar por" options={options} value="recentes" onChange={() => undefined} />);
      expect(getTrigger()).toHaveTextContent('Mais recentes');
      await userEvent.click(getTrigger());
      await userEvent.click(screen.getByRole('option', { name: 'Maior valor' }));
      expect(getTrigger()).toHaveTextContent('Mais recentes');
    });

    it('não seleciona opção desabilitada', async () => {
      const onChange = vi.fn();
      render(<Dropdown aria-label="Ordenar por" options={options} onChange={onChange} />);
      await userEvent.click(getTrigger());
      await userEvent.click(screen.getByRole('option', { name: 'Indisponível' }));
      expect(onChange).not.toHaveBeenCalled();
      expect(screen.getByRole('listbox')).toBeInTheDocument();
    });
  });

  describe('variante multi', () => {
    it('onChange recebe array e a lista permanece aberta', async () => {
      const onChange = vi.fn();
      render(<Dropdown aria-label="Ordenar por" variant="multi" options={options} onChange={onChange} />);
      await userEvent.click(getTrigger());
      await userEvent.click(screen.getByRole('option', { name: 'Mais recentes' }));
      expect(onChange).toHaveBeenLastCalledWith(['recentes']);
      await userEvent.click(screen.getByRole('option', { name: 'Maior valor' }));
      expect(onChange).toHaveBeenLastCalledWith(['recentes', 'maior']);
      expect(screen.getByRole('listbox')).toBeInTheDocument();
    });

    it('desmarca um item já selecionado', async () => {
      const onChange = vi.fn();
      render(
        <Dropdown aria-label="Ordenar por" variant="multi" options={options} defaultValue={['recentes', 'maior']} onChange={onChange} />,
      );
      await userEvent.click(getTrigger());
      await userEvent.click(screen.getByRole('option', { name: 'Maior valor' }));
      expect(onChange).toHaveBeenCalledWith(['recentes']);
    });

    it('renderiza um Checkbox por item', async () => {
      render(<Dropdown aria-label="Ordenar por" variant="multi" options={options} defaultValue={['recentes']} />);
      await userEvent.click(getTrigger());
      const boxes = screen.getAllByRole('checkbox', { hidden: true });
      expect(boxes).toHaveLength(4);
      expect(boxes[0]).toBeChecked();
      expect(boxes[1]).not.toBeChecked();
    });

    it('texto do gatilho: placeholder, rótulo e contagem', () => {
      const { rerender } = render(
        <Dropdown aria-label="Ordenar por" variant="multi" options={options} value={[]} onChange={() => undefined} />,
      );
      expect(getTrigger()).toHaveTextContent('Selecionar');
      rerender(<Dropdown aria-label="Ordenar por" variant="multi" options={options} value={['antigos']} onChange={() => undefined} />);
      expect(getTrigger()).toHaveTextContent('Mais antigos');
      rerender(<Dropdown aria-label="Ordenar por" variant="multi" options={options} value={['antigos', 'maior']} onChange={() => undefined} />);
      expect(getTrigger()).toHaveTextContent('2 selecionados');
    });
  });

  describe('teclado', () => {
    it('ArrowDown abre a lista e navega pulando desabilitados', async () => {
      render(<Dropdown aria-label="Ordenar por" options={options} />);
      getTrigger().focus();
      await userEvent.keyboard('{ArrowDown}');
      expect(screen.getByRole('listbox')).toBeInTheDocument();
      expect(getTrigger().getAttribute('aria-activedescendant')).toMatch(/option-0$/);
      await userEvent.keyboard('{ArrowDown}{ArrowDown}');
      expect(getTrigger().getAttribute('aria-activedescendant')).toMatch(/option-3$/);
      await userEvent.keyboard('{ArrowUp}');
      expect(getTrigger().getAttribute('aria-activedescendant')).toMatch(/option-1$/);
    });

    it('Home e End vão ao primeiro e último itens habilitados', async () => {
      render(<Dropdown aria-label="Ordenar por" options={options} />);
      getTrigger().focus();
      await userEvent.keyboard('{ArrowDown}{End}');
      expect(getTrigger().getAttribute('aria-activedescendant')).toMatch(/option-3$/);
      await userEvent.keyboard('{Home}');
      expect(getTrigger().getAttribute('aria-activedescendant')).toMatch(/option-0$/);
    });

    it('Enter seleciona o item ativo (single)', async () => {
      const onChange = vi.fn();
      render(<Dropdown aria-label="Ordenar por" options={options} onChange={onChange} />);
      getTrigger().focus();
      await userEvent.keyboard('{ArrowDown}{ArrowDown}{Enter}');
      expect(onChange).toHaveBeenCalledWith('antigos');
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });

    it('Space abre a lista e depois seleciona o item ativo (multi)', async () => {
      const onChange = vi.fn();
      render(<Dropdown aria-label="Ordenar por" variant="multi" options={options} onChange={onChange} />);
      getTrigger().focus();
      await userEvent.keyboard(' ');
      expect(screen.getByRole('listbox')).toBeInTheDocument();
      await userEvent.keyboard('{ArrowDown} ');
      expect(onChange).toHaveBeenCalledWith(['recentes']);
    });

    it('Escape fecha e mantém o foco no gatilho', async () => {
      render(<Dropdown aria-label="Ordenar por" options={options} />);
      await userEvent.click(getTrigger());
      await userEvent.keyboard('{Escape}');
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
      expect(getTrigger()).toHaveFocus();
    });

    it('Tab fecha a lista', async () => {
      render(<Dropdown aria-label="Ordenar por" options={options} />);
      await userEvent.click(getTrigger());
      await userEvent.tab();
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });
  });

  describe('click-outside', () => {
    it('fecha ao clicar fora', async () => {
      render(
        <div>
          <button type="button">Fora</button>
          <Dropdown aria-label="Ordenar por" options={options} />
        </div>,
      );
      await userEvent.click(getTrigger());
      expect(screen.getByRole('listbox')).toBeInTheDocument();
      await userEvent.click(screen.getByRole('button', { name: 'Fora' }));
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });
  });

  describe('desabilitado', () => {
    it('não abre e fica disabled', async () => {
      render(<Dropdown aria-label="Ordenar por" options={options} disabled />);
      expect(getTrigger()).toBeDisabled();
      await userEvent.click(getTrigger());
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });
  });

  describe('ícones (ReactNode)', () => {
    it('renderiza chevronIcon customizado no lugar do padrão', () => {
      render(<Dropdown aria-label="Ordenar por" options={options} chevronIcon={ChevronMock} />);
      expect(screen.getByTestId('chevron-icon')).toBeInTheDocument();
    });

    it('renderiza checkIcon no item selecionado (single)', async () => {
      render(<Dropdown aria-label="Ordenar por" options={options} defaultValue="recentes" checkIcon={CheckMock} />);
      await userEvent.click(getTrigger());
      expect(screen.getAllByTestId('check-icon')).toHaveLength(1);
    });
  });

  describe('union types', () => {
    it('compila variantes single e multi com tipos distintos', () => {
      const single = (
        <Dropdown aria-label="a" options={options} onChange={(v: string) => v.toUpperCase()} />
      );
      const multi = (
        <Dropdown aria-label="a" variant="multi" options={options} onChange={(v: string[]) => v.length} />
      );
      render(<>{single}{multi}</>);
      expect(screen.getAllByRole('combobox')).toHaveLength(2);
    });
  });
});
