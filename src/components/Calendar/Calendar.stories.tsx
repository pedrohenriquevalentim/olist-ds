import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Calendar } from './Calendar';
import { InputDate } from '../InputDate';

const meta: Meta<typeof Calendar> = {
  title: 'Components/Forms/Calendar',
  component: Calendar,
  parameters: {
    docs: {
      description: {
        component:
          'Grade mensal para escolher um dia, com navegação entre meses, visão de meses e destaque do dia selecionado. Usa `Date` nativo e locale pt-BR; pode ser usado sozinho ou dentro do popover do InputDate.',
      },
    },
  },
  argTypes: {
    value: { control: false, description: 'Data selecionada (controlado)' },
    defaultValue: { control: false, description: 'Data inicial (não controlado)' },
    month: { control: false, description: 'Mês exibido (controlado)' },
    defaultMonth: { control: false, description: 'Mês inicial (não controlado)' },
    minDate: { control: false, description: 'Menor data selecionável' },
    maxDate: { control: false, description: 'Maior data selecionável' },
    disabledDates: { control: false, description: 'Lista de datas ou função que bloqueia dias' },
    view: {
      control: 'inline-radio',
      options: ['day', 'month'],
      description: 'Visão exibida (controlado)',
    },
    defaultView: {
      control: 'inline-radio',
      options: ['day', 'month'],
      description: 'Visão inicial',
    },
    weekStartsOn: {
      control: 'inline-radio',
      options: [0, 1],
      description: 'Primeiro dia da semana: 0 = domingo, 1 = segunda-feira',
    },
    weekdayFormat: {
      control: 'inline-radio',
      options: ['short', 'initial'],
      description: 'Dias da semana abreviados (DOM) ou só a inicial (D)',
    },
    events: { control: false, description: 'Datas com evento: ganham um ponto sob o número' },
    legend: { control: 'text', description: 'Legenda do ponto de evento (ex.: Feriado nacional)' },
    context: {
      control: 'inline-radio',
      options: ['inline', 'popover'],
      description: 'Inline na página ou flutuante (popover) com sombra de elevação',
    },
    disabled: { control: 'boolean', description: 'Desabilita o calendário inteiro' },
    onChange: { action: 'onChange', description: 'Recebe a Date escolhida' },
    onMonthChange: { action: 'onMonthChange', description: 'Recebe o primeiro dia do novo mês' },
    onViewChange: { action: 'onViewChange', description: 'Alternância entre dias e meses' },
  },
  args: {
    defaultMonth: new Date(2026, 2, 1),
    defaultView: 'day',
  },
};

export default meta;
type Story = StoryObj<typeof Calendar>;

const PlaygroundRender = (args: React.ComponentProps<typeof Calendar>) => {
  const [data, setData] = useState<Date | null>(null);
  return (
    <Calendar
      {...args}
      value={data}
      onChange={(date) => {
        setData(date);
        args.onChange?.(date);
      }}
    />
  );
};

export const Playground: Story = { render: (args) => <PlaygroundRender {...args} /> };

export const ComDataSelecionada: Story = {
  args: { defaultValue: new Date(2026, 2, 15) },
};

export const VisaoDeMeses: Story = {
  args: { defaultView: 'month', defaultValue: new Date(2026, 2, 15) },
};

export const SemanaComecaNaSegunda: Story = {
  args: { weekStartsOn: 1, defaultValue: new Date(2026, 2, 15) },
};

export const DiasDaSemanaInicial: Story = {
  args: { weekdayFormat: 'initial' },
};

export const ComEventosELegenda: Story = {
  args: {
    events: [new Date(2026, 2, 12), new Date(2026, 2, 25)],
    legend: 'Feriado nacional',
  },
  parameters: {
    docs: {
      description: {
        story: 'Dias em `events` recebem um ponto; `legend` explica o ponto abaixo da grade.',
      },
    },
  },
};

export const Flutuante: Story = {
  args: { context: 'popover', defaultValue: new Date(2026, 2, 15) },
  decorators: [
    (Story) => (
      <div style={{ padding: '2rem' }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story: 'Variante `popover`: mesmo container, com a sombra de elevação do Figma.',
      },
    },
  },
};

export const Desabilitado: Story = {
  args: { disabled: true, legend: 'Feriado nacional', events: [new Date(2026, 2, 12)] },
};

export const ComLimites: Story = {
  args: { minDate: new Date(2026, 2, 10), maxDate: new Date(2026, 2, 25) },
  parameters: {
    docs: {
      description: {
        story: 'Dias fora de `minDate` e `maxDate` ficam desabilitados e não recebem foco.',
      },
    },
  },
};

export const SemFinsDeSemana: Story = {
  args: { disabledDates: (date: Date) => date.getDay() === 0 || date.getDay() === 6 },
  parameters: {
    docs: {
      description: {
        story: '`disabledDates` aceita uma função para bloquear regras como fins de semana.',
      },
    },
  },
};

export const DatasBloqueadas: Story = {
  args: { disabledDates: [new Date(2026, 2, 5), new Date(2026, 2, 12), new Date(2026, 2, 19)] },
};

const ComInputDateRender = () => {
  const [texto, setTexto] = useState('');
  const [data, setData] = useState<Date | null>(null);
  const formatar = (d: Date) =>
    `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
  return (
    <div style={{ width: '20rem', minHeight: '26rem' }}>
      <InputDate
        label="Vencimento"
        value={texto}
        onChange={(v, d) => {
          setTexto(v);
          if (d) setData(d);
        }}
        calendar={
          <Calendar
            value={data}
            month={data ?? undefined}
            onChange={(d) => {
              setData(d);
              setTexto(formatar(d));
            }}
          />
        }
      />
    </div>
  );
};

export const NoInputDate: Story = {
  render: () => <ComInputDateRender />,
  parameters: {
    docs: {
      description: {
        story: 'Calendar no slot `calendar` do InputDate: escolher um dia preenche o campo.',
      },
    },
  },
};
