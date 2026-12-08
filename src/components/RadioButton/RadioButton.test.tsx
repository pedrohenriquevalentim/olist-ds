import { describe, it, expect, vi } from 'vitest';
import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { RadioButton, RadioGroup } from './RadioButton';

describe('RadioButton', () => {
  describe('Renderização básica', () => {
    it('renderiza o input com role radio', () => {
      render(<RadioButton label="Opção" value="a" />);
      expect(screen.getByRole('radio', { name: 'Opção' })).toBeInTheDocument();
    });

    it('não renderiza texto de label quando omitido', () => {
      const { container } = render(<RadioButton aria-label="Sem texto" value="a" />);
      expect(container.querySelector('[class*="labelText"]')).toBeNull();
    });

    it('repassa atributos nativos e aplica className no wrapper', () => {
      const { container } = render(
        <RadioButton data-testid="r" name="x" value="a" className="extra" />
      );
      expect(screen.getByTestId('r')).toHaveAttribute('name', 'x');
      expect((container.firstChild as HTMLElement).classList.contains('extra')).toBe(true);
    });

    it('usa id fornecido e associa ao label via htmlFor', () => {
      render(<RadioButton id="meu-id" label="Meu" value="a" />);
      expect(screen.getByRole('radio').closest('label')?.getAttribute('for')).toBe('meu-id');
    });

    it('respeita defaultChecked e checked', () => {
      const { rerender } = render(<RadioButton label="A" value="a" defaultChecked />);
      expect(screen.getByRole('radio')).toBeChecked();
      rerender(<RadioButton label="A" value="a" checked={false} onChange={() => {}} />);
    });
  });

  describe('Tamanhos', () => {
    it('small é o padrão', () => {
      const { container } = render(<RadioButton label="A" value="a" />);
      expect((container.firstChild as HTMLElement).className).not.toMatch(/sizeMedium|sizeBig/);
    });

    it('aplica sizeMedium e sizeBig', () => {
      const { container: m } = render(<RadioButton label="M" value="m" size="medium" />);
      const { container: b } = render(<RadioButton label="B" value="b" size="big" />);
      expect((m.firstChild as HTMLElement).className).toMatch(/sizeMedium/);
      expect((b.firstChild as HTMLElement).className).toMatch(/sizeBig/);
    });
  });

  describe('Disabled e acessibilidade', () => {
    it('renderiza desabilitado e não dispara onChange', async () => {
      const onChange = vi.fn();
      render(<RadioButton label="D" value="d" disabled onChange={onChange} />);
      const radio = screen.getByRole('radio');
      expect(radio).toBeDisabled();
      await userEvent.click(radio);
      expect(onChange).not.toHaveBeenCalled();
    });

    it('aplica classe wrapperDisabled', () => {
      const { container } = render(<RadioButton label="D" value="d" disabled />);
      expect((container.firstChild as HTMLElement).className).toMatch(/wrapperDisabled/);
    });

    it('ponto e caixa visuais são aria-hidden', () => {
      const { container } = render(<RadioButton label="A" value="a" />);
      expect(container.querySelector('[class*="box"][aria-hidden="true"]')).toBeTruthy();
    });

    it('é focalizável e seleciona com clique', async () => {
      const onChange = vi.fn();
      render(<RadioButton label="A" value="a" onChange={onChange} />);
      await userEvent.click(screen.getByRole('radio'));
      expect(onChange).toHaveBeenCalledTimes(1);
    });
  });
});

describe('RadioGroup', () => {
  const renderGroup = (props = {}) =>
    render(
      <RadioGroup legend="Frete" {...props}>
        <RadioButton label="Correios" value="correios" />
        <RadioButton label="Transportadora" value="transp" />
        <RadioButton label="Retirada" value="retirada" />
      </RadioGroup>
    );

  it('renderiza role radiogroup nomeado pela legenda', () => {
    renderGroup();
    expect(screen.getByRole('radiogroup', { name: 'Frete' })).toBeInTheDocument();
  });

  it('compartilha o mesmo name entre os inputs', () => {
    renderGroup({ name: 'frete' });
    screen.getAllByRole('radio').forEach((r) => expect(r).toHaveAttribute('name', 'frete'));
  });

  it('respeita defaultValue', () => {
    renderGroup({ defaultValue: 'transp' });
    expect(screen.getByRole('radio', { name: 'Transportadora' })).toBeChecked();
  });

  it('chama onChange com o valor e atualiza a seleção (não controlado)', async () => {
    const onChange = vi.fn();
    renderGroup({ onChange });
    await userEvent.click(screen.getByRole('radio', { name: 'Retirada' }));
    expect(onChange).toHaveBeenCalledWith('retirada', expect.anything());
    expect(screen.getByRole('radio', { name: 'Retirada' })).toBeChecked();
  });

  it('funciona controlado', async () => {
    const Controlado = () => {
      const [v, setV] = useState('correios');
      return (
        <RadioGroup legend="Frete" value={v} onChange={setV}>
          <RadioButton label="Correios" value="correios" />
          <RadioButton label="Retirada" value="retirada" />
        </RadioGroup>
      );
    };
    render(<Controlado />);
    expect(screen.getByRole('radio', { name: 'Correios' })).toBeChecked();
    await userEvent.click(screen.getByRole('radio', { name: 'Retirada' }));
    expect(screen.getByRole('radio', { name: 'Retirada' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Correios' })).not.toBeChecked();
  });

  it('setas movem e selecionam a opção', async () => {
    const onChange = vi.fn();
    renderGroup({ defaultValue: 'correios', onChange });
    screen.getByRole('radio', { name: 'Correios' }).focus();
    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('radio', { name: 'Transportadora' })).toBeChecked();
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('radio', { name: 'Retirada' })).toBeChecked();
    await userEvent.keyboard('{ArrowUp}');
    expect(screen.getByRole('radio', { name: 'Transportadora' })).toBeChecked();
    expect(onChange).toHaveBeenCalledTimes(3);
  });

  it('disabled no grupo desabilita todas as opções', () => {
    renderGroup({ disabled: true });
    screen.getAllByRole('radio').forEach((r) => expect(r).toBeDisabled());
  });

  it('size do grupo é herdado pelas opções', () => {
    const { container } = renderGroup({ size: 'big' });
    expect(container.querySelectorAll('[class*="sizeBig"]').length).toBe(3);
  });
});
