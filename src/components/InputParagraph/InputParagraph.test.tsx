import React, { useState } from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { InputParagraph } from './InputParagraph';

describe('InputParagraph', () => {
  it('renderiza o textarea com placeholder e rows padrão 2', () => {
    render(<InputParagraph placeholder="Descreva" />);
    const field = screen.getByRole('textbox');
    expect(field.tagName).toBe('TEXTAREA');
    expect(field).toHaveAttribute('rows', '2');
    expect(screen.getByPlaceholderText('Descreva')).toBeInTheDocument();
  });

  it.each([2, 3, 4, 5] as const)('aplica rows=%i', (rows) => {
    render(<InputParagraph rows={rows} />);
    expect(screen.getByRole('textbox')).toHaveAttribute('rows', String(rows));
  });

  it('associa o label ao campo', () => {
    render(<InputParagraph label="Observações" />);
    expect(screen.getByLabelText('Observações')).toBeInTheDocument();
  });

  it('exibe o tooltip quando hasTooltip=true', () => {
    render(<InputParagraph label="Obs" hasTooltip tooltipText="Ajuda" />);
    expect(screen.getByRole('tooltip', { name: 'Ajuda' })).toBeInTheDocument();
  });

  it('exibe texto de suporte associado via aria-describedby', () => {
    render(<InputParagraph hasSupport supportText="Apoio" />);
    const field = screen.getByRole('textbox');
    const id = field.getAttribute('aria-describedby')!;
    expect(document.getElementById(id)).toHaveTextContent('Apoio');
  });

  it('não exibe suporte quando hasSupport=false', () => {
    render(<InputParagraph supportText="Oculto" />);
    expect(screen.queryByText('Oculto')).not.toBeInTheDocument();
  });

  it('aplica aria-invalid e role=alert no erro', () => {
    render(<InputParagraph isError hasSupport supportText="Inválido" />);
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent('Inválido');
  });

  it('não aplica aria-invalid por padrão', () => {
    render(<InputParagraph />);
    expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-invalid');
  });

  it('desabilita o campo e oculta o contador', () => {
    render(<InputParagraph isDisabled hasCounter maxLength={10} />);
    expect(screen.getByRole('textbox')).toBeDisabled();
    expect(screen.queryByText('0/10')).not.toBeInTheDocument();
  });

  it('chama onChange com o valor digitado', async () => {
    const onChange = vi.fn();
    render(<InputParagraph onChange={onChange} />);
    await userEvent.type(screen.getByRole('textbox'), 'ab');
    expect(onChange).toHaveBeenLastCalledWith('ab');
  });

  it('contador funciona no modo não controlado', async () => {
    render(<InputParagraph hasCounter maxLength={200} />);
    expect(screen.getByText('0/200')).toBeInTheDocument();
    await userEvent.type(screen.getByRole('textbox'), 'olá');
    expect(screen.getByText('3/200')).toBeInTheDocument();
  });

  it('contador funciona no modo controlado e referencia aria-describedby', () => {
    const Controlado = () => {
      const [v, setV] = useState('abc');
      return <InputParagraph hasCounter maxLength={10} value={v} onChange={setV} />;
    };
    render(<Controlado />);
    const field = screen.getByRole('textbox');
    expect(screen.getByText('3/10')).toBeInTheDocument();
    const id = field.getAttribute('aria-describedby')!;
    expect(document.getElementById(id)).toHaveTextContent('3/10');
  });

  it('não exibe contador sem maxLength', () => {
    render(<InputParagraph hasCounter />);
    expect(screen.queryByText(/\d+\/\d+/)).not.toBeInTheDocument();
  });

  it('não passa maxLength nativo ao textarea', () => {
    render(<InputParagraph hasCounter maxLength={5} />);
    expect(screen.getByRole('textbox')).not.toHaveAttribute('maxlength');
  });

  it('ao exceder o limite entra em erro sem bloquear a colagem', () => {
    render(<InputParagraph hasCounter maxLength={5} />);
    const field = screen.getByRole('textbox');
    fireEvent.change(field, { target: { value: 'abcdefgh' } });
    expect(field).toHaveValue('abcdefgh');
    expect(field).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText('8/5')).toBeInTheDocument();
  });

  it('anuncia só nos marcos (90% e excedido)', () => {
    render(<InputParagraph hasCounter maxLength={10} />);
    const field = screen.getByRole('textbox');
    const live = document.querySelector('[aria-live="polite"]')!;
    expect(live).toHaveTextContent('');
    fireEvent.change(field, { target: { value: 'abcd' } });
    expect(live).toHaveTextContent('');
    fireEvent.change(field, { target: { value: 'abcdefghi' } });
    expect(live).toHaveTextContent('Você atingiu 90% do limite de caracteres');
    fireEvent.change(field, { target: { value: 'abcdefghij' } });
    expect(live).toHaveTextContent('Você atingiu 90% do limite de caracteres');
    fireEvent.change(field, { target: { value: 'abcdefghijk' } });
    expect(live).toHaveTextContent('Limite de caracteres excedido');
  });

  it('aplica className no wrapper', () => {
    const { container } = render(<InputParagraph className="custom" />);
    expect(container.firstChild).toHaveClass('custom');
  });
});
