import type { Meta, StoryObj } from '@storybook/react';
import { NoticeBar } from './NoticeBar';
import { Button } from '../../components/Button';
import { Link } from '../../components/Link';
import { Icon } from '../../components/Icon';

const meta: Meta<typeof NoticeBar> = {
  title: 'Organisms/NoticeBar',
  component: NoticeBar,
  parameters: { layout: 'padded' },
  argTypes: {
    intent: {
      control: 'select',
      options: ['brand', 'informative', 'neutral', 'success', 'warning', 'error'],
      description: 'Intenção do aviso: define cores e papel ARIA.',
      table: { defaultValue: { summary: 'brand' } },
    },
    message: { control: 'text', description: 'Texto do aviso, em uma única linha.' },
    icon: { control: false, description: 'Ícone opcional (ReactNode).' },
    action: { control: false, description: 'Ação opcional: Link ou Button do DS.' },
    onDismiss: { action: 'onDismiss', description: 'Quando informado, exibe o botão de dispensar.' },
    dismissLabel: {
      control: 'text',
      description: 'Rótulo acessível do botão de dispensar.',
      table: { defaultValue: { summary: 'Dispensar aviso' } },
    },
  },
  args: {
    intent: 'brand',
    message: 'Novidade: agora você pode importar pedidos em lote.',
  },
};

export default meta;
type Story = StoryObj<typeof NoticeBar>;

export const Padrao: Story = {};

export const ComLink: Story = {
  args: { action: <Link href="#novidades">Saiba mais</Link> },
};

export const ComBotao: Story = {
  args: { intent: 'warning', message: 'Seu plano atinge o limite de pedidos neste mês.', action: <Button size="small" variant="secondary" label="Ver planos" /> },
};

export const Dispensavel: Story = {
  args: { intent: 'informative', message: 'Manutenção programada para domingo, às 02h.' },
  render: (args) => <NoticeBar {...args} onDismiss={args.onDismiss ?? (() => {})} />,
};

export const ComIcone: Story = {
  args: { intent: 'error', message: 'Não foi possível sincronizar seus produtos.', icon: <Icon name="alert-circle" size={16} color="currentColor" /> },
};

export const Intencoes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--shape-spacing-x1-8px)' }}>
      {(['brand', 'informative', 'neutral', 'success', 'warning', 'error'] as const).map((intent) => (
        <NoticeBar key={intent} intent={intent} message={`Aviso com intenção ${intent}.`} onDismiss={() => {}} />
      ))}
    </div>
  ),
};
