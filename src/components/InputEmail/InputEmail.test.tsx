import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { InputEmail } from './InputEmail';
import { Icon } from '../Icon';

describe('InputEmail', () => {
  it('aplica os padrões de e-mail', () => {
    render(<InputEmail />);
    const input = screen.getByPlaceholderText('nome@email.com');
    expect(input).toHaveAttribute('type', 'email');
    expect(input).toHaveAttribute('autocomplete', 'email');
    expect(input).toHaveAttribute('inputmode', 'email');
  });

  it('exibe o label quando fornecido', () => {
    render(<InputEmail label="E-mail" />);
    expect(screen.getByLabelText('E-mail')).toBeInTheDocument();
  });

  it('permite sobrescrever placeholder e autoComplete', () => {
    render(<InputEmail placeholder="voce@loja.com" autoComplete="username" />);
    expect(screen.getByPlaceholderText('voce@loja.com')).toHaveAttribute('autocomplete', 'username');
  });

  it('não valida no blur por padrão', async () => {
    render(<InputEmail label="E-mail" />);
    await userEvent.type(screen.getByLabelText('E-mail'), 'invalido');
    await userEvent.tab();
    expect(screen.queryByText('Informe um e-mail válido')).not.toBeInTheDocument();
    expect(screen.getByLabelText('E-mail')).not.toHaveAttribute('aria-invalid');
  });

  it('exibe erro no blur quando o e-mail é inválido', async () => {
    render(<InputEmail label="E-mail" validateOnBlur />);
    await userEvent.type(screen.getByLabelText('E-mail'), 'invalido@');
    await userEvent.tab();
    expect(screen.getByText('Informe um e-mail válido')).toBeInTheDocument();
    expect(screen.getByLabelText('E-mail')).toHaveAttribute('aria-invalid', 'true');
  });

  it('não exibe erro no blur quando o e-mail é válido', async () => {
    render(<InputEmail label="E-mail" validateOnBlur />);
    await userEvent.type(screen.getByLabelText('E-mail'), 'nome@email.com');
    await userEvent.tab();
    expect(screen.queryByText('Informe um e-mail válido')).not.toBeInTheDocument();
    expect(screen.getByLabelText('E-mail')).not.toHaveAttribute('aria-invalid');
  });

  it('não exibe erro no blur quando o campo está vazio', async () => {
    render(<InputEmail label="E-mail" validateOnBlur />);
    await userEvent.click(screen.getByLabelText('E-mail'));
    await userEvent.tab();
    expect(screen.queryByText('Informe um e-mail válido')).not.toBeInTheDocument();
  });

  it('usa a mensagem customizada de erro', async () => {
    render(<InputEmail label="E-mail" validateOnBlur invalidMessage="E-mail incorreto" />);
    await userEvent.type(screen.getByLabelText('E-mail'), 'abc');
    await userEvent.tab();
    expect(screen.getByText('E-mail incorreto')).toBeInTheDocument();
  });

  it('remove o erro de validação ao digitar novamente', async () => {
    render(<InputEmail label="E-mail" validateOnBlur />);
    const input = screen.getByLabelText('E-mail');
    await userEvent.type(input, 'abc');
    await userEvent.tab();
    expect(screen.getByText('Informe um e-mail válido')).toBeInTheDocument();
    await userEvent.type(input, 'd');
    expect(screen.queryByText('Informe um e-mail válido')).not.toBeInTheDocument();
  });

  it('mantém o erro e o suporte do consumidor com prioridade', async () => {
    render(
      <InputEmail
        label="E-mail"
        validateOnBlur
        isError
        hasSupport
        supportText="E-mail já cadastrado"
      />,
    );
    const input = screen.getByLabelText('E-mail');
    await userEvent.type(input, 'abc');
    await userEvent.tab();
    expect(screen.getByText('E-mail já cadastrado')).toBeInTheDocument();
    expect(screen.queryByText('Informe um e-mail válido')).not.toBeInTheDocument();
    await userEvent.type(input, 'd');
    expect(screen.getByText('E-mail já cadastrado')).toBeInTheDocument();
    expect(input).toHaveAttribute('aria-invalid', 'true');
  });

  it('repassa onChange com o valor e onBlur ao consumidor', async () => {
    const onChange = vi.fn();
    const onBlur = vi.fn();
    render(<InputEmail label="E-mail" onChange={onChange} onBlur={onBlur} />);
    await userEvent.type(screen.getByLabelText('E-mail'), 'a');
    await userEvent.tab();
    expect(onChange).toHaveBeenCalledWith('a');
    expect(onBlur).toHaveBeenCalledTimes(1);
  });

  it('repassa value, id, className, tooltip, suporte e sucesso', () => {
    const { container } = render(
      <InputEmail
        label="E-mail"
        id="meu-email"
        className="custom"
        value="nome@email.com"
        onChange={() => {}}
        hasTooltip
        tooltipText="Usado para login"
        hasSupport
        supportText="Confirmado"
        isSuccess
      />,
    );
    expect(screen.getByLabelText('E-mail')).toHaveAttribute('id', 'meu-email');
    expect(screen.getByLabelText('E-mail')).toHaveValue('nome@email.com');
    expect(container.firstChild).toHaveClass('custom');
    expect(container.firstChild).toHaveAttribute('data-state', 'success');
    expect(screen.getByRole('tooltip')).toHaveAttribute('aria-label', 'Usado para login');
    expect(screen.getByText('Confirmado')).toBeInTheDocument();
  });

  it('renderiza o leadIcon', () => {
    render(<InputEmail leadIcon={<Icon name="mail" size={16} color="currentColor" />} />);
    expect(document.querySelector('svg')).toBeInTheDocument();
  });

  it('desabilita o campo com isDisabled', () => {
    render(<InputEmail label="E-mail" isDisabled />);
    expect(screen.getByLabelText('E-mail')).toBeDisabled();
  });
});
