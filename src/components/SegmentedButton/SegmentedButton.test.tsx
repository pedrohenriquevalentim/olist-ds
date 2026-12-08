import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SegmentedButton } from './SegmentedButton';

const dois = [
  { value: 'a', label: 'Lista' },
  { value: 'b', label: 'Cards' },
];
const tres = [...dois, { value: 'c', label: 'Tabela' }];
const quatro = [...tres, { value: 'd', label: 'Mapa' }];

describe('SegmentedButton', () => {
  describe('Renderização', () => {
    it.each([
      [2, dois],
      [3, tres],
      [4, quatro],
    ])('renderiza %i opções', (n, options) => {
      render(<SegmentedButton options={options} label="Visão" />);
      expect(screen.getAllByRole('radio')).toHaveLength(n);
    });

    it('aplica className e repassa atributos nativos na raiz', () => {
      render(<SegmentedButton options={dois} data-testid="sb" className="extra" />);
      expect(screen.getByTestId('sb')).toHaveClass('extra');
    });
  });

  describe('ARIA', () => {
    it('usa radiogroup nomeado pelo rótulo e aria-checked nos segmentos', () => {
      render(<SegmentedButton options={dois} label="Visão" defaultValue="b" />);
      expect(screen.getByRole('radiogroup', { name: 'Visão' })).toBeInTheDocument();
      expect(screen.getByRole('radio', { name: 'Cards' })).toHaveAttribute('aria-checked', 'true');
      expect(screen.getByRole('radio', { name: 'Lista' })).toHaveAttribute('aria-checked', 'false');
    });

    it('usa roving tabindex', () => {
      render(<SegmentedButton options={tres} defaultValue="b" />);
      expect(screen.getByRole('radio', { name: 'Cards' })).toHaveAttribute('tabindex', '0');
      expect(screen.getByRole('radio', { name: 'Lista' })).toHaveAttribute('tabindex', '-1');
    });

    it('sem seleção, o primeiro habilitado é focável', () => {
      render(<SegmentedButton options={dois} />);
      expect(screen.getByRole('radio', { name: 'Lista' })).toHaveAttribute('tabindex', '0');
    });
  });

  describe('Teclado', () => {
    it('setas movem foco e seleção, com wrap', async () => {
      const onChange = vi.fn();
      const user = userEvent.setup();
      render(<SegmentedButton options={tres} defaultValue="a" onChange={onChange} />);
      screen.getByRole('radio', { name: 'Lista' }).focus();
      await user.keyboard('{ArrowRight}');
      expect(onChange).toHaveBeenLastCalledWith('b');
      expect(screen.getByRole('radio', { name: 'Cards' })).toHaveFocus();
      await user.keyboard('{ArrowLeft}{ArrowLeft}');
      expect(onChange).toHaveBeenLastCalledWith('c');
      expect(screen.getByRole('radio', { name: 'Tabela' })).toHaveAttribute('aria-checked', 'true');
    });

    it('Home e End vão ao primeiro e ao último', async () => {
      const user = userEvent.setup();
      render(<SegmentedButton options={tres} defaultValue="b" />);
      screen.getByRole('radio', { name: 'Cards' }).focus();
      await user.keyboard('{End}');
      expect(screen.getByRole('radio', { name: 'Tabela' })).toHaveAttribute('aria-checked', 'true');
      await user.keyboard('{Home}');
      expect(screen.getByRole('radio', { name: 'Lista' })).toHaveAttribute('aria-checked', 'true');
    });

    it('Space seleciona o segmento focado', async () => {
      const onChange = vi.fn();
      const user = userEvent.setup();
      render(<SegmentedButton options={dois} onChange={onChange} />);
      screen.getByRole('radio', { name: 'Lista' }).focus();
      await user.keyboard(' ');
      expect(onChange).toHaveBeenCalledWith('a');
    });

    it('pula opções desabilitadas', async () => {
      const user = userEvent.setup();
      const options = [dois[0], { ...dois[1], disabled: true }, { value: 'c', label: 'Tabela' }];
      render(<SegmentedButton options={options} defaultValue="a" />);
      screen.getByRole('radio', { name: 'Lista' }).focus();
      await user.keyboard('{ArrowRight}');
      expect(screen.getByRole('radio', { name: 'Tabela' })).toHaveFocus();
    });
  });

  describe('Desabilitado', () => {
    it('não dispara onChange com o grupo desabilitado', async () => {
      const onChange = vi.fn();
      const user = userEvent.setup();
      render(<SegmentedButton options={dois} disabled onChange={onChange} />);
      await user.click(screen.getByRole('radio', { name: 'Cards' }));
      expect(onChange).not.toHaveBeenCalled();
      expect(screen.getByRole('radiogroup')).toHaveAttribute('aria-disabled', 'true');
      screen.getAllByRole('radio').forEach((r) => expect(r).toBeDisabled());
    });

    it('desabilita uma opção isolada', () => {
      render(<SegmentedButton options={[dois[0], { ...dois[1], disabled: true }]} />);
      expect(screen.getByRole('radio', { name: 'Cards' })).toBeDisabled();
      expect(screen.getByRole('radio', { name: 'Lista' })).toBeEnabled();
    });
  });

  describe('Controlado e não controlado', () => {
    it('não controlado atualiza a seleção ao clicar', async () => {
      const user = userEvent.setup();
      render(<SegmentedButton options={dois} defaultValue="a" />);
      await user.click(screen.getByRole('radio', { name: 'Cards' }));
      expect(screen.getByRole('radio', { name: 'Cards' })).toHaveAttribute('aria-checked', 'true');
    });

    it('controlado só muda quando o pai muda o value', async () => {
      const onChange = vi.fn();
      const user = userEvent.setup();
      const { rerender } = render(<SegmentedButton options={dois} value="a" onChange={onChange} />);
      await user.click(screen.getByRole('radio', { name: 'Cards' }));
      expect(onChange).toHaveBeenCalledWith('b');
      expect(screen.getByRole('radio', { name: 'Lista' })).toHaveAttribute('aria-checked', 'true');
      rerender(<SegmentedButton options={dois} value="b" onChange={onChange} />);
      expect(screen.getByRole('radio', { name: 'Cards' })).toHaveAttribute('aria-checked', 'true');
    });
  });

  describe('labelPosition', () => {
    it('horizontal é o padrão', () => {
      render(<SegmentedButton options={dois} label="Visão" data-testid="sb" />);
      expect(screen.getByTestId('sb').className).not.toMatch(/vertical/);
    });

    it('vertical aplica a classe de coluna', () => {
      render(<SegmentedButton options={dois} label="Visão" labelPosition="vertical" data-testid="sb" />);
      expect(screen.getByTestId('sb').className).toMatch(/vertical/);
    });
  });

  describe('ReactNode', () => {
    it('injeta ícone nos segmentos e tooltip ao lado do rótulo', () => {
      render(
        <SegmentedButton
          label="Visão"
          tooltip={<span data-testid="ajuda">?</span>}
          options={[{ ...dois[0], icon: <svg data-testid="icone" /> }, dois[1]]}
        />
      );
      expect(screen.getByTestId('icone')).toBeInTheDocument();
      expect(screen.getAllByTestId('icone')).toHaveLength(1);
      expect(screen.getByTestId('ajuda')).toBeInTheDocument();
    });

    it('não renderiza área de rótulo sem label nem tooltip', () => {
      const { container } = render(<SegmentedButton options={dois} />);
      expect(container.querySelector('[class*="labelArea"]')).toBeNull();
    });

    it('expõe o texto em data-label para reservar a largura do peso selecionado', () => {
      render(<SegmentedButton options={dois} defaultValue="a" />);
      expect(screen.getByText('Lista')).toHaveAttribute('data-label', 'Lista');
      expect(screen.getByText('Cards')).toHaveAttribute('data-label', 'Cards');
    });
  });
});
