import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { InputParagraph } from './InputParagraph';

const meta: Meta<typeof InputParagraph> = {
  title: 'Components/Forms/InputParagraph',
  component: InputParagraph,
  parameters: {
    docs: {
      description: {
        component:
          'Campo de texto de várias linhas (2 a 5) com label, tooltip, texto de apoio, contador de caracteres opcional e estados de validação.',
      },
    },
  },
  argTypes: {
    label: { control: 'text', description: 'Texto do label acima do campo' },
    placeholder: { control: 'text', description: 'Texto exibido quando o campo está vazio' },
    rows: {
      control: { type: 'select' },
      options: [2, 3, 4, 5],
      description: 'Quantidade de linhas visíveis (define a altura)',
    },
    maxLength: { control: 'number', description: 'Limite de caracteres (não bloqueia a digitação)' },
    hasCounter: { control: 'boolean', description: 'Exibe o contador usado/limite (requer maxLength)' },
    hasSupport: { control: 'boolean', description: 'Exibe o texto de apoio' },
    supportText: { control: 'text', description: 'Texto de apoio' },
    hasTooltip: { control: 'boolean', description: 'Exibe o ícone de informação ao lado do label' },
    tooltipText: { control: 'text', description: 'Conteúdo acessível do tooltip' },
    isSuccess: { control: 'boolean', description: 'Estado de sucesso' },
    isError: { control: 'boolean', description: 'Estado de erro' },
    isDisabled: { control: 'boolean', description: 'Desabilita o campo' },
  },
  args: {
    label: 'Observações',
    placeholder: 'Escreva aqui',
    rows: 2,
    hasSupport: true,
    supportText: 'Texto de apoio',
  },
};

export default meta;
type Story = StoryObj<typeof InputParagraph>;

export const Playground: Story = {
  args: { hasCounter: true, maxLength: 200 },
};

export const Linhas: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(2, 1fr)' }}>
      {([2, 3, 4, 5] as const).map((rows) => (
        <InputParagraph key={rows} label={`${rows} linhas`} rows={rows} hasSupport supportText="Texto de apoio" />
      ))}
    </div>
  ),
};

export const ComContador: Story = {
  render: () => {
    const Exemplo = () => {
      const [valor, setValor] = useState('Descrição inicial');
      return (
        <InputParagraph
          label="Descrição"
          rows={3}
          maxLength={200}
          hasCounter
          hasSupport
          supportText="Conte um pouco sobre o produto"
          value={valor}
          onChange={setValor}
        />
      );
    };
    return <Exemplo />;
  },
};

export const ErroPorLimite: Story = {
  render: () => {
    const Exemplo = () => {
      const [valor, setValor] = useState('Este texto passa do limite de caracteres definido.');
      const excedeu = valor.length > 20;
      return (
        <InputParagraph
          label="Mensagem"
          rows={3}
          maxLength={20}
          hasCounter
          hasSupport
          supportText={excedeu ? 'Reduza o texto para continuar' : 'Até 20 caracteres'}
          value={valor}
          onChange={setValor}
        />
      );
    };
    return <Exemplo />;
  },
};

export const Sucesso: Story = {
  args: { isSuccess: true, defaultValue: 'Informação validada', supportText: 'Tudo certo' },
};

export const Desabilitado: Story = {
  args: { isDisabled: true, hasCounter: true, maxLength: 200, supportText: 'Campo indisponível' },
};
