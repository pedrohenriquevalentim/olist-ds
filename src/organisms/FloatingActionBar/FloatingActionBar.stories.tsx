import type { Meta, StoryObj } from '@storybook/react';
import { FloatingActionBar } from './FloatingActionBar';
import { Button } from '../../components/Button';
import { ButtonIcon } from '../../components/ButtonIcon';
import { Icon } from '../../components/Icon';

const meta: Meta<typeof FloatingActionBar> = {
  title: 'Organisms/FloatingActionBar',
  component: FloatingActionBar,
  parameters: { layout: 'centered' },
  argTypes: {
    mode: {
      control: 'select',
      options: ['selecao', 'alteracoes'],
      description: 'Contexto: ações sobre itens selecionados ou alterações pendentes.',
      table: { defaultValue: { summary: 'selecao' } },
    },
    selectedCount: { control: 'number', description: 'Modo seleção: itens marcados.' },
    actions: { control: false, description: 'Modo seleção: ações em massa (ReactNode).' },
    moreActions: { control: false, description: 'Modo seleção: ações extras (ReactNode).' },
    onClear: { action: 'onClear', description: 'Modo seleção: exibe o botão de limpar seleção.' },
    clearLabel: { control: 'text', table: { defaultValue: { summary: 'Limpar seleção' } } },
    message: { control: 'text', description: 'Modo alterações: texto do aviso.', table: { defaultValue: { summary: 'Alterações não salvas' } } },
    onDiscard: { action: 'onDiscard', description: 'Modo alterações: descartar.' },
    onSave: { action: 'onSave', description: 'Modo alterações: salvar.' },
    discardLabel: { control: 'text', table: { defaultValue: { summary: 'Descartar' } } },
    saveLabel: { control: 'text', table: { defaultValue: { summary: 'Salvar' } } },
  },
  args: { mode: 'selecao', selectedCount: 3 },
};

export default meta;
type Story = StoryObj<typeof FloatingActionBar>;

const Acoes = (
  <>
    <Button size="small" variant="secondary" label="Exportar" />
    <Button size="small" variant="secondary" label="Excluir" intent="danger" />
  </>
);

const Mais = (
  <ButtonIcon
    variant="secondary"
    size="small"
    aria-label="Mais ações"
    icon={<Icon name="more-h" size={16} color="currentColor" />}
  />
);

export const Selecao: Story = {
  args: { actions: Acoes, moreActions: Mais },
  render: (args) => <FloatingActionBar {...args} onClear={args.onClear ?? (() => {})} />,
};

export const UmSelecionado: Story = {
  args: { selectedCount: 1, actions: Acoes },
};

export const Alteracoes: Story = {
  args: { mode: 'alteracoes' },
};
