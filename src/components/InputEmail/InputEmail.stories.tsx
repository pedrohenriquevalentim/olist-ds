import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { InputEmail } from './InputEmail';
import { Icon } from '../Icon';

const meta: Meta<typeof InputEmail> = {
  title: 'Components/Forms/InputEmail',
  component: InputEmail,
  parameters: {
    docs: {
      description: {
        component:
          'Campo de e-mail de linha única. Wrapper de InputText com type="email", preenchimento automático e teclado de e-mail, e validação opcional de formato ao sair do campo.',
      },
    },
  },
  argTypes: {
    label: { control: 'text', description: 'Texto do label acima do campo' },
    placeholder: { control: 'text', description: 'Texto exibido quando o campo está vazio' },
    leadIcon: {
      control: { type: 'select' },
      options: ['nenhum', 'mail'],
      mapping: {
        nenhum: undefined,
        mail: <Icon name="mail" size={16} color="currentColor" />,
      },
      description: 'Ícone à esquerda dentro do campo (ReactNode)',
    },
    validateOnBlur: { control: 'boolean', description: 'Valida o formato do e-mail ao sair do campo' },
    invalidMessage: { control: 'text', description: 'Mensagem exibida quando o formato é inválido' },
    hasSupport: { control: 'boolean', description: 'Exibe o texto de suporte abaixo do campo' },
    supportText: { control: 'text', description: 'Texto de suporte' },
    hasTooltip: { control: 'boolean', description: 'Exibe o ícone de informação ao lado do label' },
    tooltipText: { control: 'text', description: 'Conteúdo acessível do tooltip' },
    isSuccess: { control: 'boolean', description: 'Estado de sucesso' },
    isError: { control: 'boolean', description: 'Estado de erro' },
    isDisabled: { control: 'boolean', description: 'Desabilita o campo' },
  },
};

export default meta;
type Story = StoryObj<typeof InputEmail>;

const ControlledTemplate = (args: React.ComponentProps<typeof InputEmail>) => {
  const [value, setValue] = useState(args.value ?? '');
  return <InputEmail {...args} value={value} onChange={setValue} />;
};

export const Playground: Story = {
  name: 'Playground',
  render: (args) => <ControlledTemplate {...args} />,
  args: {
    label: 'E-mail',
    hasSupport: true,
    supportText: 'Usaremos este e-mail para entrar em contato',
  },
};

export const ComValidacao: Story = {
  name: 'Com validação',
  render: (args) => <ControlledTemplate {...args} />,
  args: {
    label: 'E-mail',
    validateOnBlur: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Digite um e-mail com formato inválido e saia do campo para ver a mensagem de erro.',
      },
    },
  },
};

export const ComErro: Story = {
  name: 'Com erro',
  render: (args) => <ControlledTemplate {...args} />,
  args: {
    label: 'E-mail',
    value: 'maria@loja',
    isError: true,
    hasSupport: true,
    supportText: 'Este e-mail já está cadastrado',
  },
};

export const Sucesso: Story = {
  render: (args) => <ControlledTemplate {...args} />,
  args: {
    label: 'E-mail',
    value: 'maria@loja.com.br',
    isSuccess: true,
    hasSupport: true,
    supportText: 'E-mail confirmado',
  },
};

export const Desabilitado: Story = {
  render: (args) => <ControlledTemplate {...args} />,
  args: {
    label: 'E-mail',
    isDisabled: true,
    hasSupport: true,
    supportText: 'Campo indisponível',
  },
};
