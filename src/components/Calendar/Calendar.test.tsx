import React, { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { Calendar, getMonthWeeks } from './Calendar';

const marco = new Date(2026, 2, 15);
// Evita que "7 de março" case com "17 de março"
const dia = (n: number, mes: string) => new RegExp(`, ${n} de ${mes}`);

describe('getMonthWeeks', () => {
  it('cobre o mês em semanas completas de domingo a sábado', () => {
    const weeks = getMonthWeeks(marco);
    expect(weeks.every((week) => week.length === 7)).toBe(true);
    expect(weeks[0][0].getDay()).toBe(0);
    expect(weeks.flat().some((d) => d.getMonth() === 2 && d.getDate() === 31)).toBe(true);
  });
});

describe('Calendar', () => {
  it('renderiza grade com cabeçalhos de dia da semana e título do mês', () => {
    render(<Calendar defaultMonth={marco} />);
    expect(screen.getByRole('grid')).toBeInTheDocument();
    expect(screen.getAllByRole('columnheader')).toHaveLength(7);
    expect(screen.getByRole('columnheader', { name: 'Domingo' })).toBeInTheDocument();
    expect(screen.getByText('Março 2026')).toBeInTheDocument();
  });

  it('expõe aria-label com a data completa em cada dia', () => {
    render(<Calendar defaultMonth={marco} />);
    expect(
      screen.getByRole('gridcell', { name: 'Domingo, 15 de março de 2026' }),
    ).toBeInTheDocument();
  });

  it('marca o dia selecionado com aria-selected', () => {
    render(<Calendar defaultMonth={marco} defaultValue={marco} />);
    expect(screen.getByRole('gridcell', { name: dia(15, 'março') })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByRole('gridcell', { name: dia(16, 'março') })).toHaveAttribute(
      'aria-selected',
      'false',
    );
  });

  it('seleciona um dia no modo não controlado e dispara onChange', async () => {
    const onChange = vi.fn();
    render(<Calendar defaultMonth={marco} onChange={onChange} />);
    await userEvent.click(screen.getByRole('gridcell', { name: dia(20, 'março') }));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0][0].getDate()).toBe(20);
    expect(screen.getByRole('gridcell', { name: dia(20, 'março') })).toHaveAttribute(
      'aria-selected',
      'true',
    );
  });

  it('respeita o modo controlado', async () => {
    const onChange = vi.fn();
    render(<Calendar defaultMonth={marco} value={marco} onChange={onChange} />);
    await userEvent.click(screen.getByRole('gridcell', { name: dia(20, 'março') }));
    expect(onChange).toHaveBeenCalled();
    expect(screen.getByRole('gridcell', { name: dia(15, 'março') })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByRole('gridcell', { name: dia(20, 'março') })).toHaveAttribute(
      'aria-selected',
      'false',
    );
  });

  it('navega entre meses pelos botões e avisa onMonthChange', async () => {
    const onMonthChange = vi.fn();
    render(<Calendar defaultMonth={marco} onMonthChange={onMonthChange} />);
    await userEvent.click(screen.getByRole('button', { name: 'Próximo mês' }));
    expect(screen.getByText('Abril 2026')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Mês anterior' }));
    await userEvent.click(screen.getByRole('button', { name: 'Mês anterior' }));
    expect(screen.getByText('Fevereiro 2026')).toBeInTheDocument();
    expect(onMonthChange).toHaveBeenCalledTimes(3);
  });

  it('usa o mês controlado', () => {
    render(<Calendar month={new Date(2027, 0, 10)} />);
    expect(screen.getByText('Janeiro 2027')).toBeInTheDocument();
  });

  it('desabilita dias fora de minDate/maxDate e datas bloqueadas, sem foco', async () => {
    render(
      <Calendar
        defaultMonth={marco}
        minDate={new Date(2026, 2, 10)}
        maxDate={new Date(2026, 2, 25)}
        disabledDates={[new Date(2026, 2, 12)]}
      />,
    );
    const antes = screen.getByRole('gridcell', { name: dia(5, 'março') });
    expect(antes).toBeDisabled();
    expect(antes).toHaveAttribute('aria-disabled', 'true');
    expect(screen.getByRole('gridcell', { name: dia(12, 'março') })).toBeDisabled();
    expect(screen.getByRole('gridcell', { name: dia(28, 'março') })).toBeDisabled();
    expect(screen.getByRole('gridcell', { name: dia(11, 'março') })).toBeEnabled();
  });

  it('aceita função em disabledDates', () => {
    render(
      <Calendar defaultMonth={marco} disabledDates={(d) => d.getDay() === 0 || d.getDay() === 6} />,
    );
    expect(screen.getByRole('gridcell', { name: dia(15, 'março') })).toBeDisabled();
    expect(screen.getByRole('gridcell', { name: dia(16, 'março') })).toBeEnabled();
  });

  it('desabilita a seta quando o mês está fora do intervalo', () => {
    render(<Calendar defaultMonth={marco} minDate={new Date(2026, 2, 1)} />);
    expect(screen.getByRole('button', { name: 'Mês anterior' })).toBeDisabled();
  });

  it('seleciona com Enter e Espaço', async () => {
    const onChange = vi.fn();
    render(<Calendar defaultMonth={marco} onChange={onChange} />);
    screen.getByRole('gridcell', { name: dia(10, 'março') }).focus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it('move o foco com as setas e pula dias desabilitados', async () => {
    render(<Calendar defaultMonth={marco} disabledDates={[new Date(2026, 2, 11)]} />);
    screen.getByRole('gridcell', { name: dia(10, 'março') }).focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('gridcell', { name: dia(12, 'março') })).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('gridcell', { name: dia(19, 'março') })).toHaveFocus();
    await userEvent.keyboard('{ArrowUp}{ArrowLeft}');
    expect(screen.getByRole('gridcell', { name: dia(10, 'março') })).toHaveFocus();
  });

  it('troca de mês ao passar da borda com as setas', async () => {
    render(<Calendar defaultMonth={marco} />);
    screen.getByRole('gridcell', { name: dia(31, 'março') }).focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByText('Abril 2026')).toBeInTheDocument();
    expect(screen.getByRole('gridcell', { name: dia(1, 'abril') })).toHaveFocus();
  });

  it('PageUp e PageDown trocam o mês', async () => {
    render(<Calendar defaultMonth={marco} />);
    screen.getByRole('gridcell', { name: dia(15, 'março') }).focus();
    await userEvent.keyboard('{PageDown}');
    expect(screen.getByText('Abril 2026')).toBeInTheDocument();
    expect(screen.getByRole('gridcell', { name: dia(15, 'abril') })).toHaveFocus();
    await userEvent.keyboard('{PageUp}{PageUp}');
    expect(screen.getByText('Fevereiro 2026')).toBeInTheDocument();
  });

  it('mantém um único dia tabulável (roving tabindex)', () => {
    render(<Calendar defaultMonth={marco} defaultValue={marco} />);
    const tabbables = screen
      .getAllByRole('gridcell')
      .filter((c) => c.getAttribute('tabindex') === '0');
    expect(tabbables).toHaveLength(1);
    expect(tabbables[0]).toHaveAttribute('aria-label', expect.stringContaining('15 de março'));
  });

  it('deixa em branco os dias de outros meses (como no Figma)', () => {
    render(<Calendar defaultMonth={marco} />);
    expect(screen.queryAllByRole('gridcell', { name: /de fevereiro|de abril/ })).toHaveLength(0);
    expect(screen.getAllByRole('gridcell')).toHaveLength(31);
  });

  it('mostra os dias da semana em maiúsculas com 3 letras ou só a inicial', () => {
    const { rerender } = render(<Calendar defaultMonth={marco} />);
    expect(screen.getByText('DOM')).toBeInTheDocument();
    expect(screen.getByText('SÁB')).toBeInTheDocument();
    rerender(<Calendar defaultMonth={marco} weekdayFormat="initial" />);
    expect(screen.queryByText('DOM')).not.toBeInTheDocument();
    expect(screen.getAllByText('S')).toHaveLength(3);
  });

  it('começa a semana na segunda com weekStartsOn=1', () => {
    render(<Calendar defaultMonth={marco} weekStartsOn={1} />);
    const cabecalhos = screen.getAllByRole('columnheader');
    expect(cabecalhos[0]).toHaveAccessibleName('Segunda-feira');
    expect(cabecalhos[6]).toHaveAccessibleName('Domingo');
    expect(getMonthWeeks(marco, 1)[0][0].getDay()).toBe(1);
  });

  it('marca o dia de hoje com o rótulo "hoje"', () => {
    render(<Calendar defaultMonth={new Date()} />);
    expect(screen.getByText('hoje')).toBeInTheDocument();
    expect(screen.getByRole('gridcell', { current: 'date' })).toBeInTheDocument();
  });

  it('exibe a legenda e inclui o evento no nome acessível do dia', () => {
    render(
      <Calendar defaultMonth={marco} events={[new Date(2026, 2, 12)]} legend="Feriado nacional" />,
    );
    expect(screen.getByText('Feriado nacional')).toBeInTheDocument();
    expect(
      screen.getByRole('gridcell', { name: /12 de março.*Feriado nacional/ }),
    ).toBeInTheDocument();
  });

  it('não mostra legenda quando ela não é informada', () => {
    render(<Calendar defaultMonth={marco} events={[new Date(2026, 2, 12)]} />);
    expect(screen.queryByText('Feriado nacional')).not.toBeInTheDocument();
  });

  it('desabilita o calendário inteiro com disabled', () => {
    render(<Calendar defaultMonth={marco} disabled />);
    expect(screen.getByRole('group', { name: 'Calendário' })).toHaveAttribute(
      'aria-disabled',
      'true',
    );
    expect(screen.getByRole('button', { name: 'Mês anterior' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Próximo mês' })).toBeDisabled();
    expect(screen.getByRole('button', { name: /escolher mês/ })).toBeDisabled();
    screen.getAllByRole('gridcell').forEach((cell) => expect(cell).toBeDisabled());
  });

  it('aceita context="popover" (variante flutuante com sombra)', () => {
    render(<Calendar defaultMonth={marco} context="popover" />);
    expect(screen.getByRole('group', { name: 'Calendário' }).className).toMatch(/popover/);
  });

  it('alterna para a visão de meses e escolhe um mês', async () => {
    const onViewChange = vi.fn();
    render(<Calendar defaultMonth={marco} onViewChange={onViewChange} />);
    await userEvent.click(screen.getByRole('button', { name: /Março 2026, escolher mês/ }));
    expect(screen.queryByRole('grid')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Março de 2026' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await userEvent.click(screen.getByRole('button', { name: 'Agosto de 2026' }));
    expect(screen.getByText('Agosto 2026')).toBeInTheDocument();
    expect(onViewChange).toHaveBeenCalledTimes(2);
  });

  it('navega por ano na visão de meses', async () => {
    render(<Calendar defaultMonth={marco} defaultView="month" />);
    await userEvent.click(screen.getByRole('button', { name: 'Próximo ano' }));
    expect(screen.getByRole('button', { name: /2027, voltar para os dias/ })).toBeInTheDocument();
  });

  it('integra com estado externo', async () => {
    const Wrapper = () => {
      const [data, setData] = useState<Date | null>(null);
      return (
        <>
          <Calendar defaultMonth={marco} value={data} onChange={setData} />
          <output>{data ? data.getDate() : 'vazio'}</output>
        </>
      );
    };
    render(<Wrapper />);
    await userEvent.click(screen.getByRole('gridcell', { name: dia(7, 'março') }));
    expect(screen.getByRole('status')).toHaveTextContent('7');
  });
});
