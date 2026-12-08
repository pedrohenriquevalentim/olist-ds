import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { InputSearch } from './InputSearch';

describe('InputSearch', () => {
  it('renderiza o campo de busca com placeholder', () => {
    render(<InputSearch placeholder="Buscar produtos" />);
    expect(screen.getByRole('searchbox')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Buscar produtos')).toBeInTheDocument();
  });

  it('exibe o label quando fornecido', () => {
    render(<InputSearch label="Pesquisa" />);
    expect(screen.getByText('Pesquisa')).toBeInTheDocument();
    expect(screen.getByLabelText('Pesquisa')).toBeInTheDocument();
  });

  it('exibe o texto de suporte quando support=true e supportText fornecido', () => {
    render(<InputSearch support supportText="Digite para filtrar" />);
    expect(screen.getByText('Digite para filtrar')).toBeInTheDocument();
  });

  it('não exibe texto de suporte quando support=false', () => {
    render(<InputSearch support={false} supportText="Não deve aparecer" />);
    expect(screen.queryByText('Não deve aparecer')).not.toBeInTheDocument();
  });

  it('chama onChange ao digitar', async () => {
    const handleChange = vi.fn();
    render(<InputSearch value="" onChange={handleChange} />);
    await userEvent.type(screen.getByRole('searchbox'), 'olist');
    expect(handleChange).toHaveBeenCalled();
  });

  it('chama onSearch ao pressionar Enter', () => {
    const handleSearch = vi.fn();
    render(<InputSearch value="olist" onSearch={handleSearch} />);
    fireEvent.keyDown(screen.getByRole('searchbox'), { key: 'Enter' });
    expect(handleSearch).toHaveBeenCalledWith('olist');
  });

  it('renderiza o botão ícone de busca', () => {
    render(<InputSearch />);
    expect(screen.getByRole('button', { name: 'Buscar' })).toBeInTheDocument();
  });

  it('chama onSearch ao clicar no botão ícone', () => {
    const handleSearch = vi.fn();
    render(<InputSearch value="tênis" onSearch={handleSearch} />);
    fireEvent.click(screen.getByRole('button', { name: 'Buscar' }));
    expect(handleSearch).toHaveBeenCalledWith('tênis');
  });

  it('desabilita o input e o botão quando isDisabled=true', () => {
    render(<InputSearch isDisabled />);
    expect(screen.getByRole('searchbox')).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Buscar' })).toBeDisabled();
  });

  it('possui aria-label correto quando sem label visível', () => {
    render(<InputSearch placeholder="Pesquisar" />);
    expect(screen.getByRole('searchbox')).toHaveAttribute('aria-label', 'Pesquisar');
  });

  it('expõe o contêiner com role="search"', () => {
    render(<InputSearch />);
    expect(screen.getByRole('search')).toBeInTheDocument();
  });

  it('limpa o campo com Escape, chama onChange com vazio e mantém o foco (controlado)', () => {
    const handleChange = vi.fn();
    render(<InputSearch value="olist" onChange={handleChange} />);
    const input = screen.getByRole('searchbox');
    fireEvent.keyDown(input, { key: 'Escape' });
    expect(handleChange).toHaveBeenCalledWith('');
    expect(input).toHaveFocus();
  });

  it('limpa o campo com Escape no modo não controlado', async () => {
    render(<InputSearch />);
    const input = screen.getByRole('searchbox');
    await userEvent.type(input, 'olist');
    expect(input).toHaveValue('olist');
    await userEvent.keyboard('{Escape}');
    expect(input).toHaveValue('');
    expect(input).toHaveFocus();
  });

  it('funciona não controlado com defaultValue e onSearch', () => {
    const handleSearch = vi.fn();
    render(<InputSearch defaultValue="tênis" onSearch={handleSearch} />);
    expect(screen.getByRole('searchbox')).toHaveValue('tênis');
    fireEvent.click(screen.getByRole('button', { name: 'Buscar' }));
    expect(handleSearch).toHaveBeenCalledWith('tênis');
  });

  it('repassa atributos nativos ao input', () => {
    const handleFocus = vi.fn();
    const handleBlur = vi.fn();
    render(<InputSearch name="q" onFocus={handleFocus} onBlur={handleBlur} />);
    const input = screen.getByRole('searchbox');
    expect(input).toHaveAttribute('name', 'q');
    fireEvent.focus(input);
    fireEvent.blur(input);
    expect(handleFocus).toHaveBeenCalled();
    expect(handleBlur).toHaveBeenCalled();
  });

  it('não altera o valor no modo controlado sem atualização do pai', async () => {
    render(<InputSearch value="fixo" />);
    await userEvent.type(screen.getByRole('searchbox'), 'x');
    expect(screen.getByRole('searchbox')).toHaveValue('fixo');
  });
});
