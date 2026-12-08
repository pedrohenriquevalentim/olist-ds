import React, { useState } from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { ProductSwitch } from './ProductSwitch';
import type { ProductSwitchProps } from './ProductSwitch';

const base: ProductSwitchProps = {
  produtoAtual: 'erp',
  produtosContratados: ['erp', 'hub', 'pdv'],
  produtosNaoAtivados: [
    { id: 'credito', href: 'https://exemplo.com/credito' },
    { id: 'ia', href: 'https://exemplo.com/lis' },
  ],
};

const gatilho = () => screen.getByRole('button', { name: /Produtos Olist, / });

afterEach(() => vi.restoreAllMocks());

describe('ProductSwitch - renderização', () => {
  it('renderiza o gatilho expandido com legenda e nome', () => {
    render(<ProductSwitch {...base} />);
    expect(gatilho()).toHaveAttribute('aria-label', 'Produtos Olist, ERP');
    expect(screen.getByText('Produtos Olist')).toBeInTheDocument();
    expect(screen.getByText('ERP')).toBeInTheDocument();
  });

  it('oculta a legenda com mostrarLegenda=false', () => {
    render(<ProductSwitch {...base} mostrarLegenda={false} />);
    expect(screen.queryByText('Produtos Olist')).not.toBeInTheDocument();
    expect(screen.getByText('ERP')).toBeInTheDocument();
  });

  it('modo compacto mostra só o ícone', () => {
    const { container } = render(<ProductSwitch {...base} mode="compacto" />);
    expect(container.firstChild).toHaveAttribute('data-mode', 'compacto');
    expect(screen.queryByText('ERP')).not.toBeInTheDocument();
    expect(gatilho()).toHaveAttribute('aria-label', 'Produtos Olist, ERP');
  });

  it('usa "Lis" como nome do produto ia', () => {
    render(<ProductSwitch {...base} produtoAtual="ia" />);
    expect(gatilho()).toHaveAttribute('aria-label', 'Produtos Olist, Lis');
  });

  it('não mostra o launcher fechado', () => {
    render(<ProductSwitch {...base} />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(gatilho()).toHaveAttribute('aria-expanded', 'false');
    expect(gatilho()).toHaveAttribute('aria-haspopup', 'dialog');
  });
});

describe('ProductSwitch - abrir e fechar', () => {
  it('abre ao clicar e expõe role=dialog com nome acessível', async () => {
    render(<ProductSwitch {...base} />);
    await userEvent.click(gatilho());
    expect(screen.getByRole('dialog', { name: 'Produtos Olist' })).toBeInTheDocument();
    expect(gatilho()).toHaveAttribute('aria-expanded', 'true');
  });

  it('abre com Enter e com Espaço', async () => {
    render(<ProductSwitch {...base} />);
    gatilho().focus();
    await userEvent.keyboard('{Enter}');
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    await userEvent.keyboard(' ');
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('fecha ao clicar no gatilho de novo', async () => {
    render(<ProductSwitch {...base} />);
    await userEvent.click(gatilho());
    await userEvent.click(gatilho());
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('fecha com Escape e devolve o foco ao gatilho', async () => {
    render(<ProductSwitch {...base} />);
    await userEvent.click(gatilho());
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(gatilho()).toHaveFocus();
  });

  it('fecha ao clicar fora', async () => {
    render(
      <div>
        <ProductSwitch {...base} />
        <button type="button">Fora</button>
      </div>,
    );
    await userEvent.click(gatilho());
    fireEvent.mouseDown(screen.getByRole('button', { name: 'Fora' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('não fecha ao clicar dentro do painel', async () => {
    render(<ProductSwitch {...base} />);
    await userEvent.click(gatilho());
    fireEvent.mouseDown(screen.getByRole('dialog'));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('funciona controlado e dispara onOpenChange', async () => {
    const onOpenChange = vi.fn();
    const { rerender } = render(<ProductSwitch {...base} open={false} onOpenChange={onOpenChange} />);
    await userEvent.click(gatilho());
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    rerender(<ProductSwitch {...base} open onOpenChange={onOpenChange} />);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('abre inicialmente com defaultOpen', () => {
    render(<ProductSwitch {...base} defaultOpen />);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('posiciona o launcher à direita no compacto e abaixo no expandido', async () => {
    const { unmount } = render(<ProductSwitch {...base} mode="compacto" />);
    await userEvent.click(gatilho());
    expect(screen.getByRole('dialog').className).toMatch(/launcherRight/);
    unmount();
    render(<ProductSwitch {...base} />);
    await userEvent.click(gatilho());
    expect(screen.getByRole('dialog').className).toMatch(/launcherBelow/);
  });
});

describe('ProductSwitch - conteúdo do launcher', () => {
  it('mostra o hero do produto em uso, não clicável, com badge e aria-current', async () => {
    render(<ProductSwitch {...base} />);
    await userEvent.click(gatilho());
    const dialog = screen.getByRole('dialog');
    const hero = dialog.querySelector('[aria-current="true"]') as HTMLElement;
    expect(hero).toBeInTheDocument();
    expect(hero.tagName).not.toBe('BUTTON');
    expect(hero).toHaveTextContent('ERP');
    expect(hero).toHaveTextContent('Em uso');
    expect(hero.querySelector('button')).toBeNull();
  });

  it('lista tiles apenas dos contratados, sem repetir o atual', async () => {
    render(<ProductSwitch {...base} />);
    await userEvent.click(gatilho());
    expect(screen.getByRole('button', { name: 'Hub' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'PDV' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'ERP' })).not.toBeInTheDocument();
  });

  it('troca de produto ao clicar no tile, fecha e devolve o foco', async () => {
    const onSelecionarProduto = vi.fn();
    render(<ProductSwitch {...base} onSelecionarProduto={onSelecionarProduto} />);
    await userEvent.click(gatilho());
    await userEvent.click(screen.getByRole('button', { name: 'Hub' }));
    expect(onSelecionarProduto).toHaveBeenCalledWith('hub');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(gatilho()).toHaveFocus();
  });

  it('mostra linhas dos não ativados com "Conhecer" e aviso de nova aba', async () => {
    render(<ProductSwitch {...base} />);
    await userEvent.click(gatilho());
    expect(screen.getByRole('button', { name: 'Conhecer Crédito (abre em nova aba)' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Conhecer Lis (abre em nova aba)' })).toBeInTheDocument();
  });

  it('"Conhecer" abre o href em nova aba com noopener noreferrer e mantém o launcher aberto', async () => {
    const open = vi.spyOn(window, 'open').mockReturnValue(null);
    const onSelecionarProduto = vi.fn();
    render(<ProductSwitch {...base} onSelecionarProduto={onSelecionarProduto} />);
    await userEvent.click(gatilho());
    await userEvent.click(screen.getByRole('button', { name: /Conhecer Crédito/ }));
    expect(open).toHaveBeenCalledWith('https://exemplo.com/credito', '_blank', 'noopener,noreferrer');
    expect(onSelecionarProduto).not.toHaveBeenCalled();
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('omite grupos vazios', async () => {
    render(<ProductSwitch produtoAtual="erp" />);
    await userEvent.click(gatilho());
    expect(screen.queryByText('Seus produtos')).not.toBeInTheDocument();
    expect(screen.queryByText('Conheça outros produtos')).not.toBeInTheDocument();
  });
});

describe('ProductSwitch - teclado e foco', () => {
  it('foca o primeiro tile ao abrir', async () => {
    render(<ProductSwitch {...base} />);
    await userEvent.click(gatilho());
    expect(screen.getByRole('button', { name: 'Hub' })).toHaveFocus();
  });

  it('setas navegam entre tiles e linhas', async () => {
    render(<ProductSwitch {...base} />);
    await userEvent.click(gatilho());
    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('button', { name: 'PDV' })).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('button', { name: /Conhecer Crédito/ })).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('button', { name: /Conhecer Lis/ })).toHaveFocus();
    await userEvent.keyboard('{ArrowUp}');
    expect(screen.getByRole('button', { name: /Conhecer Crédito/ })).toHaveFocus();
    await userEvent.keyboard('{ArrowLeft}');
    expect(screen.getByRole('button', { name: 'PDV' })).toHaveFocus();
  });

  it('Home e End vão ao primeiro e ao último item', async () => {
    render(<ProductSwitch {...base} />);
    await userEvent.click(gatilho());
    await userEvent.keyboard('{End}');
    expect(screen.getByRole('button', { name: /Conhecer Lis/ })).toHaveFocus();
    await userEvent.keyboard('{Home}');
    expect(screen.getByRole('button', { name: 'Hub' })).toHaveFocus();
  });

  it('Tab percorre os itens do launcher', async () => {
    render(<ProductSwitch {...base} />);
    await userEvent.click(gatilho());
    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'PDV' })).toHaveFocus();
  });

  it('Enter em um tile troca o produto', async () => {
    const onSelecionarProduto = vi.fn();
    render(<ProductSwitch {...base} onSelecionarProduto={onSelecionarProduto} />);
    await userEvent.click(gatilho());
    await userEvent.keyboard('{Enter}');
    expect(onSelecionarProduto).toHaveBeenCalledWith('hub');
  });

  it('Escape dentro do launcher fecha e volta o foco ao gatilho (controlado)', async () => {
    const Controlado = () => {
      const [aberto, setAberto] = useState(false);
      return <ProductSwitch {...base} open={aberto} onOpenChange={setAberto} />;
    };
    render(<Controlado />);
    await userEvent.click(gatilho());
    expect(screen.getByRole('button', { name: 'Hub' })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(gatilho()).toHaveFocus();
  });
});
