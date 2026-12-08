import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { InputFile } from './InputFile';
import { Icon } from '../Icon';

const meta: Meta<typeof InputFile> = {
  title: 'Components/Forms/InputFile',
  component: InputFile,
  parameters: {
    docs: {
      description: {
        component:
          'Área para anexar um único arquivo por clique, teclado ou arrastando e soltando. Valida formato (accept) e tamanho (maxSize) e permite remover o arquivo anexado.',
      },
    },
  },
  argTypes: {
    label: { control: 'text', description: 'Texto do label acima da área' },
    placeholder: { control: 'text', description: 'Texto exibido sem arquivo' },
    hasSupport: { control: 'boolean', description: 'Exibe o texto de apoio' },
    supportText: { control: 'text', description: 'Formatos aceitos e tamanho máximo' },
    hasTooltip: { control: 'boolean', description: 'Exibe o ícone de tooltip ao lado do label' },
    tooltipText: { control: 'text', description: 'Texto do tooltip' },
    accept: { control: 'text', description: 'Formatos aceitos (ex.: ".pdf,image/*")' },
    maxSize: { control: 'number', description: 'Tamanho máximo em bytes' },
    isError: { control: 'boolean', description: 'Força o estado de erro' },
    isDisabled: { control: 'boolean', description: 'Desabilita o campo' },
    removeLabel: { control: 'text', description: 'Nome acessível do botão de remover' },
    icon: {
      control: { type: 'select' },
      options: ['padrão', 'anexo'],
      mapping: {
        padrão: undefined,
        anexo: <Icon name="attachtment" size={16} color="currentColor" />,
      },
      description: 'Ícone padrão (ReactNode)',
    },
  },
};

export default meta;
type Story = StoryObj<typeof InputFile>;

const arquivoExemplo = new File(['conteudo'], 'comprovante-de-pagamento.pdf', {
  type: 'application/pdf',
});

const ControlledTemplate = (args: React.ComponentProps<typeof InputFile>) => {
  const [file, setFile] = useState<File | null>(null);
  return <InputFile {...args} value={file} onChange={setFile} />;
};

export const Playground: Story = {
  render: (args) => <ControlledTemplate {...args} />,
  args: {
    label: 'Comprovante',
    hasSupport: true,
    supportText: 'Formatos aceitos: PDF e imagens. Tamanho máximo: 5 MB.',
    accept: '.pdf,image/*',
    maxSize: 5 * 1024 * 1024,
  },
};

export const Preenchido: Story = {
  args: {
    label: 'Comprovante',
    hasSupport: true,
    supportText: 'Formatos aceitos: PDF e imagens. Tamanho máximo: 5 MB.',
    defaultValue: arquivoExemplo,
  },
};

export const ErroPorTamanho: Story = {
  name: 'Erro por tamanho',
  render: (args) => <ControlledTemplate {...args} />,
  args: {
    label: 'Comprovante',
    hasSupport: true,
    supportText: 'Formatos aceitos: PDF. Tamanho máximo: 1 KB.',
    accept: '.pdf',
    maxSize: 1024,
  },
  parameters: {
    docs: {
      description: {
        story: 'Selecione um arquivo maior que 1 KB para ver a mensagem de erro no apoio.',
      },
    },
  },
};

export const Desabilitado: Story = {
  args: {
    label: 'Comprovante',
    hasSupport: true,
    supportText: 'Envio indisponível no momento.',
    isDisabled: true,
  },
};
