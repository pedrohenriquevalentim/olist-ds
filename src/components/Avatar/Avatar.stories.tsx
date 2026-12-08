import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { Avatar } from './Avatar';

/* Imagem mock inline (data-URI SVG) — sem dependência de URL externa */
const imagemMock =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#c9d6f7"/><circle cx="16" cy="13" r="6" fill="#5b6f9e"/><path d="M4 32c0-7 5-11 12-11s12 4 12 11z" fill="#5b6f9e"/></svg>',
  );

const meta: Meta<typeof Avatar> = {
  title: 'Components/Data Display/Avatar',
  component: Avatar,
  parameters: { layout: 'centered' },
  argTypes: {
    name: {
      control: 'text',
      description:
        'Nome da pessoa ou conta (obrigatório). Gera as iniciais e o texto alternativo da imagem.',
    },
    src: {
      control: 'text',
      description: 'URL da imagem. Sem ela, ou se falhar ao carregar, exibe as iniciais.',
    },
    initials: {
      control: 'text',
      description: 'Substitui as iniciais calculadas a partir de `name`.',
    },
    showName: {
      control: 'boolean',
      description: 'Exibe o nome ao lado do círculo. Com imagem, o `alt` fica vazio.',
      table: { defaultValue: { summary: 'false' } },
    },
  },
  args: { name: 'Maria Silva', showName: false },
};

export default meta;
type Story = StoryObj<typeof Avatar>;

export const Playground: Story = {};

export const ComImagem: Story = {
  name: 'Com imagem',
  args: { src: imagemMock },
};

export const ComIniciais: Story = {
  name: 'Com iniciais',
  args: { name: 'João Pedro Souza' },
};

export const ComNome: Story = {
  name: 'Com nome',
  args: { showName: true, src: imagemMock },
};

export const ListaDePessoas: Story = {
  name: 'Lista de pessoas',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Avatar name="Maria Silva" src={imagemMock} showName />
      <Avatar name="João Pedro Souza" showName />
      <Avatar name="Ana" showName />
    </div>
  ),
};
