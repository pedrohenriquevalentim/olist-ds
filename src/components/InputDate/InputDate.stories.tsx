import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { InputDate } from './InputDate';
import { Icon } from '../Icon';

const meta: Meta<typeof InputDate> = {
  title: 'Components/Forms/InputDate',
  component: InputDate,
  parameters: {
    docs: {
      description: {
        component:
          'Campo de data com máscara DD/MM/AAAA, validação de data real (incluindo ano bissexto) e slot opcional para um calendário em popover.',
      },
    },
  },
  argTypes: {
    label: { control: 'text', description: 'Texto do label acima do campo' },
    placeholder: { control: 'text', description: 'Texto exibido quando o campo está vazio' },
    hasSupport: { control: 'boolean', description: 'Exibe o texto de apoio abaixo do campo' },
    supportText: { control: 'text', description: 'Texto de apoio (dica do formato por padrão)' },
    hasTooltip: { control: 'boolean', description: 'Exibe o ícone de informação ao lado do label' },
    tooltipText: { control: 'text', description: 'Conteúdo acessível do tooltip' },
    isError: { control: 'boolean', description: 'Estado de erro — destaca o campo em vermelho' },
    isDisabled: { control: 'boolean', description: 'Desabilita o campo' },
    icon: {
      control: { type: 'select' },
      options: ['padrão', 'relógio'],
      mapping: {
        padrão: undefined,
        relógio: <Icon name="clock" size={16} color="currentColor" />,
      },
      description: 'Ícone decorativo à direita (ReactNode)',
    },
    calendar: { control: false, description: 'Conteúdo do popover (ex.: Calendar)' },
    value: { control: 'text', description: 'Valor controlado no formato DD/MM/AAAA' },
    min: { control: false, description: 'Menor data aceita' },
    max: { control: false, description: 'Maior data aceita' },
    onChange: { action: 'onChange', description: 'Recebe (valor, Date | null)' },
    onOpenChange: { action: 'onOpenChange', description: 'Abertura/fechamento do popover' },
  },
  args: {
    label: 'Data de vencimento',
    hasSupport: true,
    hasTooltip: false,
    isError: false,
    isDisabled: false,
  },
  decorators: [
    (Story) => (
      <div style={{ width: '20rem', minHeight: '6rem' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof InputDate>;

const PlaygroundRender = (args: React.ComponentProps<typeof InputDate>) => {
  const [valor, setValor] = useState('');
  return (
    <InputDate
      {...args}
      value={valor}
      onChange={(v, d) => {
        setValor(v);
        args.onChange?.(v, d);
      }}
    />
  );
};

export const Playground: Story = { render: (args) => <PlaygroundRender {...args} /> };

export const ComValor: Story = {
  args: { defaultValue: '15/03/2026' },
};

export const ComErro: Story = {
  args: {
    defaultValue: '31/02/2026',
    isError: true,
    supportText: 'Informe uma data válida no formato DD/MM/AAAA',
  },
};

export const Desabilitado: Story = {
  args: { isDisabled: true, defaultValue: '15/03/2026' },
};

const CalendarioMock = () => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.25rem' }}>
    {Array.from({ length: 14 }, (_, i) => (
      <button key={i} type="button" aria-label={`Dia ${i + 1}`}>
        {i + 1}
      </button>
    ))}
  </div>
);

export const ComCalendario: Story = {
  args: { hasSupport: true },
  render: (args) => (
    <div style={{ minHeight: '20rem' }}>
      <InputDate {...args} calendar={<CalendarioMock />} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'O slot `calendar` recebe o Calendar real. Aqui, um mock simples: abre no foco, fecha com Escape ou clique fora.',
      },
    },
  },
};
