import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { List } from './List';
import type { ListOption } from './List';

/* ============================
   Mocks
   ============================ */

const IconeLoja = (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4 9l1-5h14l1 5M5 9v10h14V9M9 19v-5h6v5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

const modulos: ListOption[] = [
  { value: 'pedidos', label: 'Pedidos' },
  { value: 'produtos', label: 'Produtos' },
  { value: 'estoque', label: 'Estoque' },
  { value: 'financeiro', label: 'Financeiro' },
  { value: 'relatorios', label: 'Relatórios', disabled: true },
];

const lojas: ListOption[] = [
  { value: 'matriz', label: 'Loja Matriz', icon: IconeLoja },
  { value: 'centro', label: 'Loja Centro', icon: IconeLoja },
  { value: 'online', label: 'Loja Online', icon: IconeLoja },
  { value: 'outlet', label: 'Outlet', icon: IconeLoja, disabled: true },
];

const contas: ListOption[] = [
  { value: 'ana', label: 'Ana Souza', description: 'Administradora' },
  { value: 'bruno', label: 'Bruno Lima', description: 'Financeiro' },
  { value: 'carla', label: 'Carla Dias', description: 'Atendimento' },
  { value: 'diego', label: 'Diego Rocha', description: 'Acesso suspenso', disabled: true },
];

const cidades: ListOption[] = [
  'São Paulo', 'Rio de Janeiro', 'Belo Horizonte', 'Curitiba', 'Porto Alegre',
  'Salvador', 'Recife', 'Fortaleza', 'Brasília', 'Goiânia', 'Manaus', 'Belém',
].map((c) => ({ value: c.toLowerCase().replace(/\s+/g, '-'), label: c }));

/* ============================
   Meta
   ============================ */

const meta: Meta<typeof List> = {
  title: 'Components/Overlay/List',
  component: List,
  parameters: { layout: 'centered' },
  argTypes: {
    items: { control: 'object', description: 'Opções: `{ value, label, icon?, description?, disabled? }`.' },
    multiple: {
      control: 'boolean',
      description: 'Seleção múltipla: `aria-multiselectable`, Checkbox por item e `value`/`onChange` com array.',
      table: { defaultValue: { summary: 'false' } },
    },
    autocomplete: {
      control: 'boolean',
      description: 'Modo de busca. O pai filtra os itens; a lista apenas ajusta o estilo.',
      table: { defaultValue: { summary: 'false' } },
    },
    activeIndex: {
      control: 'number',
      description: 'Índice do item ativo quando o pai controla a navegação (foco no campo). Se omitido, a lista é focável e navega por setas.',
    },
    maxVisibleItems: {
      control: 'number',
      description: 'Itens visíveis antes da rolagem.',
      table: { defaultValue: { summary: '10' } },
    },
    elevated: {
      control: 'boolean',
      description: 'Aplica fundo, raio e sombra de popover. Desative se o pai já tem sombra.',
      table: { defaultValue: { summary: 'true' } },
    },
    emptyMessage: { control: 'text', description: 'Mensagem exibida sem itens.' },
    value: { control: false, description: '`string` (única) ou `string[]` (múltipla).' },
    onChange: { action: 'alterado', description: 'Disparado ao selecionar um item.' },
  },
};

export default meta;
type Story = StoryObj<typeof List>;

const Caixa = ({ children }: { children: React.ReactNode }) => (
  <div style={{ width: '16rem' }}>{children}</div>
);

/* ============================
   Stories
   ============================ */

export const Playground: Story = {
  args: { items: modulos, 'aria-label': 'Módulos' },
  render: (args) => {
    const [valor, setValor] = useState<string | string[] | undefined>(args.multiple ? [] : undefined);
    return (
      <Caixa>
        <List
          {...(args as object)}
          items={args.items}
          multiple={args.multiple as true}
          value={valor as string[]}
          onChange={(v) => setValor(v as string | string[])}
        />
      </Caixa>
    );
  },
};

export const Simples: Story = {
  render: () => {
    const [valor, setValor] = useState('produtos');
    return (
      <Caixa>
        <List aria-label="Módulos" items={modulos} value={valor} onChange={setValor} />
      </Caixa>
    );
  },
};

export const ComIcone: Story = {
  name: 'Com ícone',
  render: () => {
    const [valor, setValor] = useState('matriz');
    return (
      <Caixa>
        <List aria-label="Lojas" items={lojas} value={valor} onChange={setValor} />
      </Caixa>
    );
  },
};

export const ComDescricao: Story = {
  name: 'Com descrição',
  render: () => {
    const [valor, setValor] = useState('ana');
    return (
      <Caixa>
        <List aria-label="Pessoas" items={contas} value={valor} onChange={setValor} />
      </Caixa>
    );
  },
};

export const Multipla: Story = {
  name: 'Múltipla',
  render: () => {
    const [valor, setValor] = useState<string[]>(['pedidos', 'estoque']);
    return (
      <Caixa>
        <List aria-label="Módulos" multiple items={modulos} value={valor} onChange={setValor} />
      </Caixa>
    );
  },
};

export const Autocomplete: Story = {
  render: () => {
    const [busca, setBusca] = useState('');
    const [valor, setValor] = useState<string | undefined>();
    const filtradas = cidades.filter((c) => c.label.toLowerCase().includes(busca.toLowerCase()));
    return (
      <Caixa>
        <input
          aria-label="Buscar cidade"
          placeholder="Buscar cidade"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          style={{ width: '100%', boxSizing: 'border-box', marginBottom: '0.5rem' }}
        />
        <List
          autocomplete
          aria-label="Cidades"
          items={filtradas}
          value={valor}
          onChange={setValor}
          maxVisibleItems={5}
          emptyMessage="Nenhuma cidade encontrada"
        />
      </Caixa>
    );
  },
};

export const Rolagem: Story = {
  render: () => {
    const [valor, setValor] = useState<string | undefined>();
    return (
      <Caixa>
        <List aria-label="Cidades" items={cidades} value={valor} onChange={setValor} maxVisibleItems={5} />
      </Caixa>
    );
  },
};

export const Desabilitado: Story = {
  render: () => (
    <Caixa>
      <List
        aria-label="Módulos indisponíveis"
        items={modulos.map((m) => ({ ...m, disabled: true }))}
        value="pedidos"
      />
    </Caixa>
  ),
};
