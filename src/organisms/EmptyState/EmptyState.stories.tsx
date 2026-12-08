import type { Meta, StoryObj } from '@storybook/react';
import { EmptyState } from './EmptyState';
import { Button } from '../../components/Button';

const meta: Meta<typeof EmptyState> = {
  title: 'Organisms/EmptyState',
  component: EmptyState,
  parameters: { layout: 'padded' },
  argTypes: {
    tipo: {
      control: 'select',
      options: ['vazio', 'sem-resultado', 'erro', 'sem-permissao', 'sucesso', 'primeiro-uso', 'educativo'],
      description: 'Situação representada: define layout e ícone padrão.',
      table: { defaultValue: { summary: 'vazio' } },
    },
    title: { control: 'text', description: 'Título do estado.' },
    description: { control: 'text', description: 'Texto de apoio.' },
    titleAs: { control: 'select', options: ['h2', 'h3', 'h4'], table: { defaultValue: { summary: 'h3' } } },
    icon: { control: false, description: 'Substitui o ícone padrão do tipo (ReactNode).' },
    media: { control: false, description: 'Mídia do tipo `primeiro-uso`.' },
    eyebrow: { control: 'text', description: 'Texto acima do título, só em `primeiro-uso`.' },
    actions: { control: false, description: 'Ações: no máximo uma primária e uma secundária.' },
    children: { control: false, description: 'Cards de apoio do tipo `educativo`.' },
  },
  args: {
    tipo: 'vazio',
    title: 'Você ainda não tem registros',
    description: 'Quando você criar ou importar registros, eles aparecem aqui.',
  },
};

export default meta;
type Story = StoryObj<typeof EmptyState>;

const Primaria = ({ label }: { label: string }) => <Button size="small" variant="primary" label={label} />;
const Secundaria = ({ label }: { label: string }) => <Button size="small" variant="secondary" label={label} />;

export const Vazio: Story = {
  args: {
    actions: (
      <>
        <Primaria label="Criar registro" />
        <Secundaria label="Importar" />
      </>
    ),
  },
};

export const SemResultado: Story = {
  args: {
    tipo: 'sem-resultado',
    title: 'Nenhum resultado encontrado',
    description: 'Não achamos registros com esses filtros. Tente outros termos.',
    actions: <Secundaria label="Limpar filtros" />,
  },
};

export const Erro: Story = {
  args: {
    tipo: 'erro',
    title: 'Não foi possível carregar',
    description: 'Houve um problema ao buscar as informações. Tente novamente.',
    actions: <Primaria label="Tentar novamente" />,
  },
};

export const SemPermissao: Story = {
  args: {
    tipo: 'sem-permissao',
    title: 'Você não tem acesso a esta página',
    description: 'Peça a quem administra sua conta para liberar o acesso.',
    actions: (
      <>
        <Primaria label="Voltar ao início" />
        <Secundaria label="Falar com o administrador" />
      </>
    ),
  },
};

export const Sucesso: Story = {
  args: {
    tipo: 'sucesso',
    title: 'Tudo certo',
    description: 'A operação foi concluída com sucesso.',
    actions: (
      <>
        <Primaria label="Ver registro" />
        <Secundaria label="Criar outro" />
      </>
    ),
  },
};

export const PrimeiroUso: Story = {
  args: {
    tipo: 'primeiro-uso',
    eyebrow: 'Primeiros passos',
    title: 'Comece por aqui',
    description: 'Explique em uma ou duas frases o que esta área faz e qual é o primeiro passo.',
    media: (
      <div
        role="img"
        aria-label="Imagem de exemplo"
        style={{
          width: '12rem',
          height: '9rem',
          background:
            'linear-gradient(135deg, var(--color-background-feedback-brand-subtle), var(--color-background-feedback-informative-subtle))',
        }}
      />
    ),
    actions: <Primaria label="Começar" />,
  },
};

export const Educativo: Story = {
  args: {
    tipo: 'educativo',
    title: 'Veja o que você pode fazer aqui',
    description: undefined,
    children: [
      ['Crie o primeiro registro', 'Informe os dados básicos para começar.'],
      ['Acompanhe o andamento', 'Veja o status de cada etapa em um só lugar.'],
      ['Transforme em resultado', 'Gere o próximo passo a partir do registro.'],
    ].map(([titulo, texto]) => (
      <div
        key={titulo}
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--shape-spacing-x1-8px)',
          padding: 'var(--shape-spacing-x2-16px)',
          background: 'var(--color-background-feedback-neutral-subtle)',
          borderRadius: 'var(--shape-border-radius-x2-16px)',
        }}
      >
        <strong>{titulo}</strong>
        <span>{texto}</span>
        <Secundaria label="Saber mais" />
      </div>
    )),
  },
};
