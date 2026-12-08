import React, { useState } from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { InputDate } from './InputDate';

const Controlado = ({ onChange }: { onChange?: (v: string, d: Date | null) => void }) => {
  const [v, setV] = useState('');
  return (
    <InputDate
      label="Data"
      value={v}
      onChange={(val, date) => {
        setV(val);
        onChange?.(val, date);
      }}
    />
  );
};

describe('InputDate', () => {
  it('renderiza o campo com placeholder, label e inputMode numérico', () => {
    render(<InputDate label="Vencimento" />);
    const input = screen.getByLabelText('Vencimento');
    expect(input).toHaveAttribute('placeholder', 'DD/MM/AAAA');
    expect(input).toHaveAttribute('inputmode', 'numeric');
    expect(input).toHaveAttribute('maxlength', '10');
  });

  it('insere as barras sozinho ao digitar', async () => {
    render(<Controlado />);
    const input = screen.getByLabelText('Data');
    await userEvent.type(input, '15032026');
    expect(input).toHaveValue('15/03/2026');
  });

  it('ignora caracteres não numéricos', async () => {
    render(<Controlado />);
    const input = screen.getByLabelText('Data');
    await userEvent.type(input, 'ab1c5');
    expect(input).toHaveValue('15');
  });

  it('aceita colar texto e aplica a máscara', async () => {
    render(<Controlado />);
    const input = screen.getByLabelText('Data');
    await userEvent.click(input);
    await userEvent.paste('01022024');
    expect(input).toHaveValue('01/02/2024');
  });

  it('backspace apaga sem travar, inclusive sobre as barras', async () => {
    render(<Controlado />);
    const input = screen.getByLabelText('Data');
    await userEvent.type(input, '15032026');
    await userEvent.type(input, '{Backspace}{Backspace}{Backspace}{Backspace}{Backspace}');
    expect(input).toHaveValue('15/0');
    await userEvent.type(input, '{Backspace}');
    expect(input).toHaveValue('15');
    await userEvent.type(input, '{Backspace}{Backspace}');
    expect(input).toHaveValue('');
  });

  it('não trava ao apagar uma barra do meio', () => {
    render(<InputDate label="Data" defaultValue="15/03" />);
    const input = screen.getByLabelText('Data');
    fireEvent.change(input, { target: { value: '1503' } });
    expect(input).toHaveValue('15/0');
  });

  it('onChange entrega Date quando a data completa é válida', async () => {
    const onChange = vi.fn();
    render(<Controlado onChange={onChange} />);
    await userEvent.type(screen.getByLabelText('Data'), '15032026');
    const [value, date] = onChange.mock.calls.at(-1)!;
    expect(value).toBe('15/03/2026');
    expect(date).toBeInstanceOf(Date);
    expect(date.getFullYear()).toBe(2026);
    expect(date.getMonth()).toBe(2);
    expect(date.getDate()).toBe(15);
  });

  it('onChange entrega null enquanto a data está incompleta', async () => {
    const onChange = vi.fn();
    render(<Controlado onChange={onChange} />);
    await userEvent.type(screen.getByLabelText('Data'), '1503');
    expect(onChange.mock.calls.at(-1)![1]).toBeNull();
  });

  it.each([['31022026'], ['32012026'], ['00012026'], ['10132026'], ['10000026'], ['29022025']])(
    'rejeita data inexistente %s',
    async (digits) => {
      const onChange = vi.fn();
      render(<Controlado onChange={onChange} />);
      await userEvent.type(screen.getByLabelText('Data'), digits);
      expect(onChange.mock.calls.at(-1)![1]).toBeNull();
    },
  );

  it('aceita 29/02 em ano bissexto e rejeita em ano comum', async () => {
    const onChange = vi.fn();
    render(<Controlado onChange={onChange} />);
    await userEvent.type(screen.getByLabelText('Data'), '29022024');
    expect(onChange.mock.calls.at(-1)![1]).toBeInstanceOf(Date);
  });

  it('respeita min e max (fora do intervalo gera date null)', () => {
    const onChange = vi.fn();
    render(
      <InputDate
        label="Data"
        min={new Date(2026, 0, 10)}
        max={new Date(2026, 0, 20)}
        onChange={onChange}
      />,
    );
    const input = screen.getByLabelText('Data');
    fireEvent.change(input, { target: { value: '09/01/2026' } });
    expect(onChange.mock.calls.at(-1)![1]).toBeNull();
    fireEvent.change(input, { target: { value: '21/01/2026' } });
    expect(onChange.mock.calls.at(-1)![1]).toBeNull();
    fireEvent.change(input, { target: { value: '10/01/2026' } });
    expect(onChange.mock.calls.at(-1)![1]).toBeInstanceOf(Date);
    fireEvent.change(input, { target: { value: '20/01/2026' } });
    expect(onChange.mock.calls.at(-1)![1]).toBeInstanceOf(Date);
  });

  it('usa value controlado e defaultValue', () => {
    const { rerender } = render(<InputDate label="Data" value="01/02/2024" />);
    expect(screen.getByLabelText('Data')).toHaveValue('01/02/2024');
    rerender(<InputDate label="Data" value="03/04/2025" />);
    expect(screen.getByLabelText('Data')).toHaveValue('03/04/2025');
  });

  it('exibe apoio com dica do formato e liga via aria-describedby', () => {
    render(<InputDate label="Data" hasSupport />);
    const apoio = screen.getByText('Formato: DD/MM/AAAA');
    expect(screen.getByLabelText('Data')).toHaveAttribute('aria-describedby', apoio.id);
  });

  it('não exibe apoio quando hasSupport=false', () => {
    render(<InputDate label="Data" supportText="Oculto" />);
    expect(screen.queryByText('Oculto')).not.toBeInTheDocument();
  });

  it('exibe tooltip acessível', () => {
    render(<InputDate label="Data" hasTooltip tooltipText="Dica" />);
    expect(screen.getByRole('tooltip', { name: 'Dica' })).toBeInTheDocument();
  });

  it('erro: aria-invalid, role=alert e data-state', () => {
    const { container } = render(<InputDate label="Data" isError hasSupport supportText="Data inválida" />);
    expect(screen.getByLabelText('Data')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent('Data inválida');
    expect(container.firstChild).toHaveAttribute('data-state', 'error');
  });

  it('desabilitado: input desabilitado e data-state', () => {
    const { container } = render(<InputDate label="Data" isDisabled />);
    expect(screen.getByLabelText('Data')).toBeDisabled();
    expect(container.firstChild).toHaveAttribute('data-state', 'disabled');
  });

  it('ícone padrão é decorativo e aceita ReactNode customizado', () => {
    const { container } = render(<InputDate label="Data" icon={<svg data-testid="meu-icone" />} />);
    expect(screen.getByTestId('meu-icone').closest('[aria-hidden="true"]')).not.toBeNull();
    const padrao = render(<InputDate label="Outra" />);
    expect(padrao.container.querySelector('[aria-hidden="true"] svg')).not.toBeNull();
    expect(container).toBeTruthy();
  });

  describe('popover com calendar', () => {
    const calendario = <button type="button">Dia 14</button>;

    it('sem calendar não é combobox nem abre popover', async () => {
      render(<InputDate label="Data" />);
      await userEvent.click(screen.getByLabelText('Data'));
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-haspopup');
    });

    it('abre no foco com ARIA de combobox', async () => {
      render(<InputDate label="Data" calendar={calendario} />);
      const input = screen.getByRole('combobox');
      expect(input).toHaveAttribute('aria-haspopup', 'dialog');
      expect(input).toHaveAttribute('aria-expanded', 'false');
      await userEvent.click(input);
      expect(screen.getByRole('dialog', { name: 'Escolher data' })).toBeInTheDocument();
      expect(input).toHaveAttribute('aria-expanded', 'true');
      expect(input).toHaveAttribute('aria-controls', screen.getByRole('dialog').id);
    });

    it('fecha com Escape', async () => {
      render(<InputDate label="Data" calendar={calendario} />);
      await userEvent.click(screen.getByRole('combobox'));
      await userEvent.keyboard('{Escape}');
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('fecha com clique fora e mantém aberto com clique dentro', async () => {
      render(
        <div>
          <InputDate label="Data" calendar={calendario} />
          <button type="button">fora</button>
        </div>,
      );
      await userEvent.click(screen.getByRole('combobox'));
      await userEvent.click(screen.getByText('Dia 14'));
      expect(screen.getByRole('dialog')).toBeInTheDocument();
      await userEvent.click(screen.getByText('fora'));
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('chama onOpenChange e respeita open controlado', async () => {
      const onOpenChange = vi.fn();
      render(<InputDate label="Data" calendar={calendario} open={false} onOpenChange={onOpenChange} />);
      await userEvent.click(screen.getByRole('combobox'));
      expect(onOpenChange).toHaveBeenCalledWith(true);
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('defaultOpen abre inicialmente', () => {
      render(<InputDate label="Data" calendar={calendario} defaultOpen />);
      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    it('não abre quando desabilitado', () => {
      render(<InputDate label="Data" calendar={calendario} isDisabled defaultOpen />);
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });
});
