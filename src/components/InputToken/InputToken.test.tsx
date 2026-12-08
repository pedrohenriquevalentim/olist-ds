import React, { useState } from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { InputToken } from './InputToken';

const boxes = () => screen.getAllByRole('textbox') as HTMLInputElement[];

describe('InputToken', () => {
  it('renderiza 6 caixas por padrão e o label', () => {
    render(<InputToken label="Código de verificação" />);
    expect(boxes()).toHaveLength(6);
    expect(screen.getByText('Código de verificação')).toBeInTheDocument();
  });

  it('respeita length customizado', () => {
    render(<InputToken length={4} />);
    expect(boxes()).toHaveLength(4);
    expect(boxes()[3]).toHaveAttribute('aria-label', 'dígito 4 de 4');
  });

  it('avança o foco ao digitar', async () => {
    render(<InputToken />);
    await userEvent.click(boxes()[0]);
    await userEvent.keyboard('12');
    expect(boxes()[0].value).toBe('1');
    expect(boxes()[1].value).toBe('2');
    expect(boxes()[2]).toHaveFocus();
  });

  it('Backspace apaga e volta para a caixa anterior', async () => {
    render(<InputToken defaultValue="123" />);
    await userEvent.click(boxes()[2]);
    await userEvent.keyboard('{Backspace}');
    expect(boxes()[2].value).toBe('');
    expect(boxes()[1]).toHaveFocus();
  });

  it('Backspace em caixa vazia volta e apaga a anterior', async () => {
    render(<InputToken defaultValue="12" />);
    await userEvent.click(boxes()[2]);
    await userEvent.keyboard('{Backspace}');
    expect(boxes()[1].value).toBe('');
    expect(boxes()[0].value).toBe('1');
    expect(boxes()[1]).toHaveFocus();
  });

  it('setas, Home e End movem o foco', async () => {
    render(<InputToken defaultValue="123456" />);
    await userEvent.click(boxes()[2]);
    await userEvent.keyboard('{ArrowRight}');
    expect(boxes()[3]).toHaveFocus();
    await userEvent.keyboard('{ArrowLeft}{ArrowLeft}');
    expect(boxes()[1]).toHaveFocus();
    await userEvent.keyboard('{End}');
    expect(boxes()[5]).toHaveFocus();
    await userEvent.keyboard('{Home}');
    expect(boxes()[0]).toHaveFocus();
  });

  it('colar distribui o código, filtra inválidos e respeita length', async () => {
    const onChange = vi.fn();
    render(<InputToken length={4} onChange={onChange} />);
    await userEvent.click(boxes()[0]);
    await userEvent.paste('1a2-3 4999');
    expect(boxes().map((b) => b.value).join('')).toBe('1234');
    expect(onChange).toHaveBeenLastCalledWith('1234');
  });

  it('dispara onComplete ao preencher todas as caixas', async () => {
    const onComplete = vi.fn();
    render(<InputToken length={3} onComplete={onComplete} />);
    await userEvent.click(boxes()[0]);
    await userEvent.keyboard('12');
    expect(onComplete).not.toHaveBeenCalled();
    await userEvent.keyboard('3');
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(onComplete).toHaveBeenCalledWith('123');
  });

  it('numérico rejeita letras e usa inputMode numeric', async () => {
    render(<InputToken />);
    expect(boxes()[0]).toHaveAttribute('inputmode', 'numeric');
    await userEvent.click(boxes()[0]);
    await userEvent.keyboard('a1');
    expect(boxes()[0].value).toBe('1');
  });

  it('alfanumérico aceita letras e dígitos e ajusta o aria-label', async () => {
    render(<InputToken characters="alphanumeric" />);
    expect(boxes()[0]).toHaveAttribute('aria-label', 'caractere 1 de 6');
    await userEvent.click(boxes()[0]);
    await userEvent.keyboard('a1-');
    expect(boxes()[0].value).toBe('a');
    expect(boxes()[1].value).toBe('1');
    expect(boxes()[2].value).toBe('');
  });

  it('funciona controlado', async () => {
    const Controlled = () => {
      const [v, setV] = useState('');
      return (
        <>
          <InputToken value={v} onChange={setV} length={4} />
          <output data-testid="out">{v}</output>
        </>
      );
    };
    render(<Controlled />);
    await userEvent.click(boxes()[0]);
    await userEvent.keyboard('987');
    expect(screen.getByTestId('out')).toHaveTextContent('987');
    expect(boxes()[2].value).toBe('7');
  });

  it('funciona não controlado com defaultValue', () => {
    render(<InputToken defaultValue="42" />);
    expect(boxes()[0].value).toBe('4');
    expect(boxes()[1].value).toBe('2');
  });

  it('seleciona o conteúdo ao focar e usa one-time-code na primeira caixa', async () => {
    render(<InputToken defaultValue="5" />);
    expect(boxes()[0]).toHaveAttribute('autocomplete', 'one-time-code');
    expect(boxes()[1]).not.toHaveAttribute('autocomplete', 'one-time-code');
    const selectSpy = vi.spyOn(boxes()[0], 'select');
    fireEvent.focus(boxes()[0]);
    expect(selectSpy).toHaveBeenCalled();
  });

  it('expõe atributos ARIA do grupo e das caixas', () => {
    render(<InputToken label="Código" hasSupport supportText="Apoio" />);
    const group = screen.getByRole('group', { name: 'Código' });
    expect(group).toBeInTheDocument();
    expect(boxes()[0]).toHaveAttribute('aria-label', 'dígito 1 de 6');
    expect(boxes()[0]).toHaveAttribute('aria-describedby', screen.getByText('Apoio').id);
  });

  it('exibe tooltip quando hasTooltip=true', () => {
    render(<InputToken label="Código" hasTooltip tooltipText="Enviado por SMS" />);
    expect(screen.getByRole('tooltip', { name: 'Enviado por SMS' })).toBeInTheDocument();
  });

  it('estado de erro: aria-invalid e apoio com role alert', () => {
    render(<InputToken isError hasSupport supportText="Código inválido" />);
    expect(boxes()[0]).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent('Código inválido');
  });

  it('estado de sucesso define data-state e não usa alert', () => {
    const { container } = render(<InputToken isSuccess hasSupport supportText="Confirmado" />);
    expect(container.firstChild).toHaveAttribute('data-state', 'success');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('desabilitado desabilita todas as caixas', () => {
    const { container } = render(<InputToken isDisabled />);
    boxes().forEach((b) => expect(b).toBeDisabled());
    expect(container.firstChild).toHaveAttribute('data-state', 'disabled');
  });

  it('aplica className e name (campo oculto com o código)', () => {
    const { container } = render(<InputToken className="custom" name="otp" defaultValue="12" />);
    expect(container.firstChild).toHaveClass('custom');
    expect(container.querySelector('input[type="hidden"][name="otp"]')).toHaveValue('12');
  });
});
