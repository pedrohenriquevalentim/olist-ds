import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { ContentCard } from './ContentCard';
import { Button } from '../../components/Button';

const MidiaMock = () => (
  <div
    role="img"
    aria-label="Imagem de exemplo"
    style={{
      width: '100%',
      height: '100%',
      background:
        'linear-gradient(135deg, var(--color-background-feedback-brand-subtle), var(--color-background-feedback-informative-subtle))',
    }}
  />
);

const Rodape = () => (
  <>
    <Button size="small" variant="secondary" label="Cancelar" />
    <Button size="small" variant="primary" label="Salvar" />
  </>
);

const meta: Meta<typeof ContentCard> = {
  title: 'Organisms/ContentCard',
  component: ContentCard,
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '30rem' }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    surface: {
      control: 'select',
      options: ['padrao', 'sutil', 'destaque'],
      description: 'Superfície do card.',
      table: { defaultValue: { summary: 'padrao' } },
    },
    layout: {
      control: 'select',
      options: ['vertical', 'horizontal', 'horizontal-invertido'],
      description: 'Posição da mídia. Na horizontal a mídia tem 96px fixos.',
      table: { defaultValue: { summary: 'vertical' } },
    },
    padding: {
      control: 'select',
      options: ['none', 'compact', 'default', 'comfortable'],
      description: 'Espaçamento interno: 0, 12px, 16px ou 24px.',
      table: { defaultValue: { summary: 'default' } },
    },
    title: { control: 'text', description: 'Título do cabeçalho.' },
    titleAs: { control: 'select', options: ['h2', 'h3', 'h4'], table: { defaultValue: { summary: 'h3' } } },
    description: { control: 'text', description: 'Descrição de apoio.' },
    showDivider: { control: 'boolean', description: 'Divisor acima do rodapé.' },
    selected: { control: 'boolean', description: 'Card escolhido (borda de 2px).' },
    selectable: { control: 'select', options: [undefined, 'radio', 'checkbox'], description: 'Torna o card selecionável.' },
    disabled: { control: 'boolean', description: 'Desabilita o card.' },
    media: { control: false, description: 'Slot de mídia (ReactNode).' },
    action: { control: false, description: 'Slot de ação do cabeçalho (ReactNode).' },
    footer: { control: false, description: 'Slot de rodapé (ReactNode).' },
    children: { control: false, description: 'Slot de corpo (ReactNode).' },
  },
  args: {
    surface: 'padrao',
    layout: 'vertical',
    padding: 'default',
    title: 'Título do card',
    description: 'Descrição de apoio com até duas linhas.',
  },
};

export default meta;
type Story = StoryObj<typeof ContentCard>;

export const Padrao: Story = {
  args: { children: <p style={{ margin: 0 }}>Conteúdo do corpo do card.</p> },
};

export const ComMidiaERodape: Story = {
  args: { media: <MidiaMock />, footer: <Rodape />, showDivider: true, children: <p style={{ margin: 0 }}>Conteúdo do corpo do card.</p> },
};

export const Horizontal: Story = {
  args: { layout: 'horizontal', media: <MidiaMock /> },
};

export const HorizontalInvertido: Story = {
  args: { layout: 'horizontal-invertido', media: <MidiaMock /> },
};

export const Sutil: Story = { args: { surface: 'sutil' } };

export const Destaque: Story = { args: { surface: 'destaque', footer: <Rodape /> } };

export const Paddings: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--shape-spacing-x2-16px)' }}>
      {(['none', 'compact', 'default', 'comfortable'] as const).map((padding) => (
        <ContentCard key={padding} {...args} padding={padding} title={`padding: ${padding}`} />
      ))}
    </div>
  ),
};

export const Clicavel: Story = {
  args: { onClick: () => {}, title: 'Card clicável', description: 'Use Tab para focar e Enter ou Espaço para abrir.' },
};

export const Selecionavel: Story = {
  render: (args) => {
    const Host = () => {
      const [escolhido, setEscolhido] = useState('mensal');
      return (
        <div role="radiogroup" aria-label="Plano" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--shape-spacing-x2-16px)' }}>
          {['mensal', 'anual'].map((plano) => (
            <ContentCard
              key={plano}
              {...args}
              title={`Plano ${plano}`}
              selectable="radio"
              selected={escolhido === plano}
              onClick={() => setEscolhido(plano)}
            />
          ))}
        </div>
      );
    };
    return <Host />;
  },
};

export const Desabilitado: Story = {
  args: { onClick: () => {}, disabled: true, title: 'Card desabilitado' },
};
