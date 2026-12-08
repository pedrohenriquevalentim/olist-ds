import type { Meta, StoryObj } from '@storybook/react';
import { InputToken } from './InputToken';

const meta: Meta<typeof InputToken> = {
  title: 'Components/Forms/InputToken',
  component: InputToken,
  parameters: {
    docs: {
      description: {
        component:
          'Campo de código com uma caixa por caractere, para códigos de verificação de uso único. O foco avança ao digitar e é possível colar o código completo.',
      },
    },
  },
  argTypes: {
    label: { control: 'text', description: 'Texto do label acima das caixas' },
    length: { control: { type: 'number', min: 2, max: 8 }, description: 'Quantidade de caixas' },
    characters: {
      control: { type: 'select' },
      options: ['numeric', 'alphanumeric'],
      description: 'Caracteres aceitos: só dígitos ou letras e dígitos',
    },
    hasSupport: { control: 'boolean', description: 'Exibe o texto de apoio abaixo das caixas' },
    supportText: { control: 'text', description: 'Texto de apoio' },
    hasTooltip: { control: 'boolean', description: 'Exibe o ícone de informação ao lado do label' },
    tooltipText: { control: 'text', description: 'Conteúdo acessível do tooltip' },
    isSuccess: { control: 'boolean', description: 'Estado de sucesso' },
    isError: { control: 'boolean', description: 'Estado de erro' },
    isDisabled: { control: 'boolean', description: 'Desabilita o campo' },
    onChange: { action: 'onChange', description: 'Disparado a cada alteração do código' },
    onComplete: { action: 'onComplete', description: 'Disparado ao preencher todas as caixas' },
  },
};

export default meta;
type Story = StoryObj<typeof InputToken>;

export const Playground: Story = {
  args: {
    label: 'Código de verificação',
    length: 6,
    characters: 'numeric',
    hasSupport: true,
    supportText: 'Enviamos um código para o seu celular.',
  },
};

export const QuatroDigitos: Story = {
  name: 'Quatro dígitos',
  args: {
    label: 'Código de 4 dígitos',
    length: 4,
    hasSupport: true,
    supportText: 'Digite o código recebido por SMS.',
  },
};

export const Alfanumerico: Story = {
  name: 'Alfanumérico',
  args: {
    label: 'Código de acesso',
    characters: 'alphanumeric',
    hasSupport: true,
    supportText: 'Aceita letras e números.',
  },
};

export const Erro: Story = {
  args: {
    label: 'Código de verificação',
    defaultValue: '123456',
    isError: true,
    hasSupport: true,
    supportText: 'Código inválido. Confira e tente novamente.',
  },
};

export const Sucesso: Story = {
  args: {
    label: 'Código de verificação',
    defaultValue: '123456',
    isSuccess: true,
    hasSupport: true,
    supportText: 'Código confirmado.',
  },
};

export const Desabilitado: Story = {
  args: {
    label: 'Código de verificação',
    isDisabled: true,
    hasSupport: true,
    supportText: 'Campo indisponível.',
  },
};
