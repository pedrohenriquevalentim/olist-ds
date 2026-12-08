import React, { useState } from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { InputFile } from './InputFile';

const pdf = (name = 'contrato.pdf', size = 10) =>
  new File([new Uint8Array(size)], name, { type: 'application/pdf' });

const getNative = (container: HTMLElement) =>
  container.querySelector('input[type="file"]') as HTMLInputElement;

const selecionar = (container: HTMLElement, file: File) =>
  fireEvent.change(getNative(container), { target: { files: [file] } });

describe('InputFile', () => {
  it('renderiza a dropzone com role button e o texto padrão', () => {
    render(<InputFile label="Anexo" />);
    const zone = screen.getByRole('button', { name: 'Anexo' });
    expect(zone).toHaveAttribute('tabindex', '0');
    expect(screen.getByText('arraste o arquivo ou clique aqui')).toBeInTheDocument();
  });

  it('exibe label, tooltip e texto de apoio associado', () => {
    render(
      <InputFile label="Anexo" hasTooltip tooltipText="Ajuda" hasSupport supportText="PDF até 5 MB" />,
    );
    expect(screen.getByText('Anexo')).toBeInTheDocument();
    expect(screen.getByRole('tooltip')).toHaveAttribute('aria-label', 'Ajuda');
    const zone = screen.getByRole('button', { name: 'Anexo' });
    expect(zone).toHaveAttribute('aria-describedby', screen.getByText('PDF até 5 MB').id);
  });

  it('seleciona um arquivo, mostra o nome, chama onChange e anuncia', () => {
    const onChange = vi.fn();
    const { container } = render(<InputFile label="Anexo" onChange={onChange} />);
    const file = pdf();
    selecionar(container, file);
    expect(onChange).toHaveBeenCalledWith(file);
    expect(screen.getByText('contrato.pdf')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('contrato.pdf anexado');
    expect(screen.getByRole('button', { name: 'Remover arquivo' })).toBeInTheDocument();
  });

  it('aceita arquivo por arrastar e soltar', () => {
    const onChange = vi.fn();
    render(<InputFile label="Anexo" onChange={onChange} />);
    const zone = screen.getByRole('button', { name: 'Anexo' });
    const file = pdf();
    fireEvent.dragOver(zone);
    expect(zone).toHaveAttribute('data-dragging');
    fireEvent.drop(zone, { dataTransfer: { files: [file] } });
    expect(zone).not.toHaveAttribute('data-dragging');
    expect(onChange).toHaveBeenCalledWith(file);
  });

  it('recusa formato inválido com erro, alert e onError', () => {
    const onChange = vi.fn();
    const onError = vi.fn();
    const { container } = render(
      <InputFile label="Anexo" accept=".png,image/jpeg" onChange={onChange} onError={onError} />,
    );
    selecionar(container, pdf());
    expect(onChange).not.toHaveBeenCalled();
    expect(onError).toHaveBeenCalledWith('tipo');
    expect(screen.getByRole('alert')).toHaveTextContent('Formato de arquivo não aceito.');
    expect(screen.getByRole('button', { name: 'Anexo' })).toHaveAttribute('aria-invalid', 'true');
  });

  it('aceita formatos por curinga de mime e extensão', () => {
    const onChange = vi.fn();
    const { container } = render(<InputFile label="Anexo" accept="image/*,.pdf" onChange={onChange} />);
    selecionar(container, pdf());
    selecionar(container, new File(['x'], 'foto.png', { type: 'image/png' }));
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it('recusa arquivo maior que maxSize', () => {
    const onChange = vi.fn();
    const onError = vi.fn();
    const { container } = render(
      <InputFile label="Anexo" maxSize={1024} onChange={onChange} onError={onError} />,
    );
    selecionar(container, pdf('grande.pdf', 2048));
    expect(onChange).not.toHaveBeenCalled();
    expect(onError).toHaveBeenCalledWith('tamanho');
    expect(screen.getByRole('alert')).toHaveTextContent('O arquivo excede o tamanho máximo de 1 KB.');
  });

  it('remove o arquivo e devolve o foco à dropzone', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<InputFile label="Anexo" defaultValue={pdf()} onChange={onChange} />);
    await user.click(screen.getByRole('button', { name: 'Remover arquivo' }));
    expect(onChange).toHaveBeenCalledWith(null);
    expect(screen.getByText('arraste o arquivo ou clique aqui')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Anexo' })).toHaveFocus();
  });

  it('usa removeLabel personalizado', () => {
    render(<InputFile label="Anexo" defaultValue={pdf()} removeLabel="Excluir anexo" />);
    expect(screen.getByRole('button', { name: 'Excluir anexo' })).toBeInTheDocument();
  });

  it('abre o seletor nativo com clique, Enter e Espaço', async () => {
    const user = userEvent.setup();
    const { container } = render(<InputFile label="Anexo" />);
    const click = vi.spyOn(getNative(container), 'click');
    const zone = screen.getByRole('button', { name: 'Anexo' });
    await user.click(zone);
    zone.focus();
    await user.keyboard('{Enter}');
    await user.keyboard(' ');
    expect(click).toHaveBeenCalledTimes(3);
  });

  it('modo controlado reflete value e não altera sozinho', () => {
    const onChange = vi.fn();
    const { container, rerender } = render(<InputFile label="Anexo" value={null} onChange={onChange} />);
    selecionar(container, pdf('novo.pdf'));
    expect(onChange).toHaveBeenCalled();
    expect(screen.queryByText('novo.pdf')).not.toBeInTheDocument();
    rerender(<InputFile label="Anexo" value={pdf('novo.pdf')} onChange={onChange} />);
    expect(screen.getByText('novo.pdf')).toBeInTheDocument();
  });

  it('funciona controlado com estado do pai', async () => {
    const Pai = () => {
      const [f, setF] = useState<File | null>(null);
      return <InputFile label="Anexo" value={f} onChange={setF} />;
    };
    const { container } = render(<Pai />);
    selecionar(container, pdf('a.pdf'));
    expect(screen.getByText('a.pdf')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Remover arquivo' }));
    expect(screen.queryByText('a.pdf')).not.toBeInTheDocument();
  });

  it('isError mostra apoio com role alert', () => {
    render(<InputFile label="Anexo" isError hasSupport supportText="Anexo obrigatório" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Anexo obrigatório');
    expect(screen.getByRole('button', { name: 'Anexo' })).toHaveAttribute('aria-invalid', 'true');
  });

  it('injeta ícones ReactNode customizados', () => {
    render(<InputFile label="Anexo" icon={<svg data-testid="meu-icone" />} />);
    expect(screen.getByTestId('meu-icone')).toBeInTheDocument();
  });

  it('desabilitado: não abre seletor, não aceita drop e sai da ordem de tab', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const { container } = render(<InputFile label="Anexo" isDisabled onChange={onChange} />);
    const zone = screen.getByRole('button', { name: 'Anexo' });
    const click = vi.spyOn(getNative(container), 'click');
    expect(zone).toHaveAttribute('aria-disabled', 'true');
    expect(zone).toHaveAttribute('tabindex', '-1');
    await user.click(zone);
    fireEvent.drop(zone, { dataTransfer: { files: [pdf()] } });
    expect(click).not.toHaveBeenCalled();
    expect(onChange).not.toHaveBeenCalled();
    expect(getNative(container)).toBeDisabled();
  });
});
