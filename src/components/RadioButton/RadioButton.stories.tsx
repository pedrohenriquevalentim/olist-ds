import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { RadioButton, RadioGroup } from './RadioButton';

/* ============================
   Meta
   ============================ */

const meta: Meta<typeof RadioButton> = {
  title: 'Components/Forms/RadioButton',
  component: RadioButton,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    label: {
      control: 'text',
      description: 'Texto exibido ao lado do botão de opção.',
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'big'],
      description:
        'Altura da área clicável: small 32px, medium 36px, big 40px. A caixa visual continua com 16px.',
      table: { defaultValue: { summary: 'small' } },
    },
    checked: {
      control: 'boolean',
      description: 'Define se a opção está selecionada (modo controlado).',
    },
    disabled: {
      control: 'boolean',
      description: 'Desabilita a opção, bloqueando interações e alterando a aparência.',
      table: { defaultValue: { summary: 'false' } },
    },
    onChange: {
      action: 'alterado',
      description: 'Callback disparado ao selecionar a opção.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof RadioButton>;

/* ============================
   Stories
   ============================ */

export const Playground: Story = {
  args: {
    label: 'Opção',
    value: 'opcao',
  },
};

export const Estados: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
      <RadioButton label="Desmarcado — enabled" value="a" name="estados" />
      <RadioButton label="Selecionado — enabled" value="b" name="estados-b" defaultChecked />
      <RadioButton label="Desmarcado — disabled" value="c" name="estados-c" disabled />
      <RadioButton label="Selecionado — disabled" value="d" name="estados-d" disabled defaultChecked />
    </div>
  ),
  parameters: { layout: 'padded' },
};

export const Tamanhos: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
      <RadioButton size="small" label="Small — 32px" value="s" name="tamanhos-s" />
      <RadioButton size="medium" label="Medium — 36px" value="m" name="tamanhos-m" />
      <RadioButton size="big" label="Big — 40px" value="b" name="tamanhos-b" />
    </div>
  ),
  parameters: { layout: 'padded' },
};

export const Grupo: Story = {
  name: 'Grupo (RadioGroup)',
  render: () => {
    const [frete, setFrete] = useState('correios');
    return (
      <RadioGroup legend="Forma de envio" value={frete} onChange={setFrete}>
        <RadioButton label="Correios" value="correios" />
        <RadioButton label="Transportadora" value="transportadora" />
        <RadioButton label="Retirada na loja" value="retirada" />
        <RadioButton label="Entrega indisponível" value="indisponivel" disabled />
      </RadioGroup>
    );
  },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story:
          'O `RadioGroup` renderiza `role="radiogroup"` com legenda e compartilha o `name` entre as opções. As setas movem e selecionam a opção; `Tab` entra e sai do grupo.',
      },
    },
  },
};
