# Componentes — API Completa

**Auto-gerado por `npm run build`**
**Última atualização:** 2026-12-08
**Versão do pacote:** 1.1.0
**Versão da skill:** 3.26

---

Este arquivo contém a API completa de todos os componentes do design system.

## Componentes Disponíveis (45)

### AlertBar

Faixa de aviso fixa no conteúdo, com uma linha de texto e uma ação opcional, que comunica o estado de uma tela ou seção.

**Quando usar:**
- Aviso persistente sobre a tela inteira ou uma seção (manutenção, pendência, novidade)
- Feedback de status com ação direta (ex.: "Reenviar", "Ver detalhes")

**Quando NÃO usar:**
- Confirmação passageira após uma ação — usar Toast
- Erro de campo — usar a mensagem do próprio input
- Decisão obrigatória — usar AlertDialog

**Combina com:** Button, Link, ButtonIcon

> **Nota:** Uma única linha de texto mais ação. Borda inferior de 2px via shape-border-width-x2-2px. Só a intenção error usa role="alert"; as demais usam role="status".

**Props:**
```typescript
/** Intenção do aviso. Define cores e o papel ARIA (`alert` em error, `status` nas demais). */
intent?: AlertBarIntent;
/** Texto do aviso, em uma única linha. */
message: React.ReactNode;
/** Ícone opcional. Use `currentColor` nos SVGs para herdar a cor da intenção. */
icon?: React.ReactNode;
/** Ação opcional, como um Link ou Button. */
action?: React.ReactNode;
/** Quando informado, exibe o botão de fechar e chama esta função ao clicar. */
onClose?: () => void;
/** Rótulo acessível do botão de fechar. */
closeLabel?: string;
```

**Variantes:**
```typescript
type AlertBarIntent = 'brand' | 'neutral' | 'informative' | 'success' | 'warning' | 'error'
```

**Caminho:** `src/components/AlertBar/`

---

### AlertDialog

Janela modal curta que interrompe o fluxo para pedir uma confirmação ou decisão, geralmente antes de uma ação irreversível.

**Quando usar:**
- Confirmar ações destrutivas ou irreversíveis (excluir, descartar)
- Avisar de perda de dados não salvos

**Quando NÃO usar:**
- Mensagens informativas — usar Toast ou Alert Bar
- Formulários ou conteúdo extenso — usar Modal ou Drawer

**Combina com:** Button

> **Nota:** O botão destrutivo nunca é o foco inicial: o foco vai para a ação segura (cancelar). Usa role="alertdialog". O type=destructive troca só o botão de confirmação para Button intent="danger"; o diálogo não muda de cor. Clique no backdrop não fecha, pois exige decisão.

**Props:**
```typescript
/** Controla a visibilidade. Fechado, nada é renderizado. */
open: boolean;
/** `destructive` troca apenas o botão de confirmação para `intent="danger"`. */
type?: 'default' | 'destructive';
/** Título do diálogo. Descreve a decisão em uma frase curta. */
title: React.ReactNode;
/** Texto de apoio com a consequência da ação. */
description?: React.ReactNode;
/** Rótulo do botão de cancelar (ação segura, recebe o foco inicial). */
cancelLabel?: string;
/** Rótulo do botão de confirmar. */
confirmLabel: string;
/** Chamado ao clicar em cancelar ou pressionar Escape. */
onCancel?: () => void;
/** Chamado ao clicar em confirmar. */
onConfirm?: () => void;
```

**Caminho:** `src/components/AlertDialog/`

---

### Avatar

Representa uma pessoa ou conta com imagem ou iniciais, e opcionalmente o nome ao lado.

**Quando usar:**
- Identificar a pessoa logada ou o autor de uma ação
- Listas de pessoas, equipes, comentários e menus

**Quando NÃO usar:**
- Logotipo de empresa ou produto — usar Logo
- Ícone de ação — usar ButtonIcon

**Combina com:** MenuGlobal, Card, Badge

> **Nota:** Tamanho único de 32px. name é obrigatório: gera as iniciais quando não há src e o texto alternativo da imagem (alt vazio se showName estiver ativo, porque o nome já está visível). Não é interativo; para clique, envolva em um Button com aria-label.

**Props:**
```typescript
/** Nome da pessoa ou conta. Gera as iniciais e o texto alternativo da imagem. */
name: string;
/** URL da imagem. Sem ela (ou se falhar ao carregar), exibe as iniciais. */
src?: string;
/** Substitui as iniciais calculadas a partir de `name`. */
initials?: string;
/** Exibe o nome ao lado do círculo. */
showName?: boolean;
```

**Caminho:** `src/components/Avatar/`

---

### Badge

Etiqueta compacta que comunica o status ou a categoria de um item, em dois tipos: tag e status.

**Quando usar:**
- Mostrar o status de um pedido, anúncio ou integração
- Classificar itens por categoria em listas e tabelas

**Quando NÃO usar:**
- Filtro que o usuário alterna — usar Chip
- Contagem de notificações — usar o indicador do MenuGlobal
- Ação — usar Button

**Combina com:** Card, Table, Avatar, Icon

> **Nota:** type="tag" tem fundo sólido e aceita intent brand, accent, informative ou neutral; type="status" tem fundo suave com ícone e aceita success, error, warning, brand, informative ou neutral (união discriminada: combinações inválidas não compilam). O texto é obrigatório e o significado nunca depende só da cor. Não é interativo. O ícone herda a cor do texto por currentColor, então os tokens badges-*-shape-color que faltam no repo não são necessários.

**Props:**
```typescript
type: 'tag';
intent: BadgeTagIntent;
```

**Variantes:**
```typescript
type BadgeTagIntent = 'brand' | 'accent' | 'informative' | 'neutral'
type BadgeStatusIntent = 'success' | 'error' | 'warning' | 'brand' | 'informative' | 'neutral'
```

**Caminho:** `src/components/Badge/`

---

### Breadcrumb

Trilha de navegação que mostra onde o usuário está na hierarquia do produto e permite voltar a qualquer nível anterior. A última entrada é a página atual.

**Quando usar:**
- Páginas aninhadas dentro de uma hierarquia, no cabeçalho da página
- Ajudar o usuário a se localizar e a voltar a níveis anteriores sem depender do botão voltar do navegador

**Quando NÃO usar:**
- Fluxos lineares com etapas — usar Stepper
- Navegação principal do produto — usar MenuGlobal
- Páginas de primeiro nível sem hierarquia — não exibir breadcrumb
- Link isolado de 'voltar' ou navegação inline em texto — usar Link

**Combina com:** Link, ButtonIcon, MenuGlobal

> **Nota:** A página atual não é clicável e vem com aria-current="page". Os separadores (chevron) são decorativos e ficam com aria-hidden. O item inicial é um ButtonIcon (home) tertiary/big. O token breadcrumb-shape-color-current colore o chevron separador, apesar do nome. Os níveis anteriores reaproveitam a cor do Link (enabled/hover/pressed).

**Props:**
```typescript
/** Níveis da trilha, do mais alto ao mais baixo. O último é a página atual. */
items: BreadcrumbItem[];
/** Ícone do item inicial (home). Quando omitido, o item inicial não é exibido. */
homeIcon?: React.ReactNode;
/** Destino do item inicial. */
homeHref?: string;
/** Nome acessível do item inicial. */
homeLabel?: string;
```

**Caminho:** `src/components/Breadcrumb/`

---

### Button

Ação de interação — dispara uma operação com efeito colateral (salvar, confirmar, navegar com ação associada, excluir).

**Quando usar:**
- Disparar uma operação que muda estado (salvar, confirmar, enviar)
- Ação principal, secundária ou terciária dentro de formulário, modal ou toolbar
- Ação destrutiva (excluir, remover) — usar intent="danger"

**Quando NÃO usar:**
- Navegação pura sem efeito colateral — usar Link
- Seleção entre opções mutuamente exclusivas — usar Segmented Button ou Radio Button
- Alternância de estado binário persistente — usar Checkbox, Toggle ou Chip
- Ação cujo ícone basta para ser compreendida — usar ButtonIcon

**Combina com:** Icon, ButtonIcon, Link

> **Nota:** variant define a hierarquia (primary, secondary, tertiary) e intent define o significado (default, danger). Ação destrutiva usa intent="danger", nunca uma variant própria. Tamanhos: big 40px, medium 36px, small 32px. leadIcon e actionIcon aceitam qualquer ReactNode e herdam a cor por currentColor.

**Props:**
```typescript
variant?: 'primary' | 'secondary' | 'tertiary';
/** Significado da ação: `danger` para ações destrutivas (excluir, remover). */
intent?: 'default' | 'danger';
size?: 'big' | 'medium' | 'small';
label?: string;
leadIcon?: React.ReactNode;
actionIcon?: React.ReactNode;
```

**Caminho:** `src/components/Button/`

---

### ButtonIcon

Botão de ação com apenas ícone, sem label. Variante compacta do Button para ações cujo ícone é reconhecível no contexto.

**Quando usar:**
- A ação é universalmente reconhecível pelo ícone (fechar, editar, expandir)
- O espaço horizontal é limitado e o label seria redundante
- Dentro de toolbars, cards de lista, cabeçalhos de seção ou campos de busca
- Ação destrutiva por ícone (excluir) — usar intent="danger"

**Quando NÃO usar:**
- A ação precisa de texto para ser compreendida — usar Button com label
- É a ação principal da tela — usar Button primary com label visível
- Há mais de 3 ButtonIcon seguidos sem agrupamento — usar um menu de ações

**Combina com:** Button, InputSearch, Card, Tooltip

> **Nota:** aria-label passa a ser obrigatório na interface: o ícone não é acessível por si só. Tamanhos: big 40px, medium 36px, small 32px (antes a metadata dizia 48px, o que estava errado).

**Props:**
```typescript
variant?: 'primary' | 'secondary' | 'tertiary';
/** Significado da ação: `danger` para ações destrutivas (excluir, remover). */
intent?: 'default' | 'danger';
size?: 'big' | 'medium' | 'small';
icon: React.ReactNode;
/** Obrigatório: o ícone sozinho não tem nome acessível. */
'aria-label': string;
```

**Caminho:** `src/components/ButtonIcon/`

---

### Calendar

Grade mensal para escolher um dia, com navegação entre meses e destaque do dia selecionado.

**Quando usar:**
- Seleção de uma data com visão do mês (agenda, filtro por data)
- Popover de data aberto a partir de um InputDate

**Quando NÃO usar:**
- Digitar uma data conhecida — usar InputDate
- Selecionar um intervalo — fora do escopo desta versão
- Escolher apenas mês ou ano — usar Dropdown

**Combina com:** InputDate, ButtonIcon, Overlay

> **Nota:** Borda do container via shape-border-width-x1-1px. A legenda do cabeçalho usa --color-text-container-title (#10100f), não --text-caption-color. Navegação por teclado com setas entre dias; dias fora do mês ficam apagados e dias desabilitados não recebem foco.

**Props:**
```typescript
/** Data selecionada (modo controlado). Use `null` para nenhuma seleção */
value?: Date | null;
/** Data inicial (modo não controlado) */
defaultValue?: Date | null;
/** Disparado ao escolher um dia */
onChange?: (date: Date) => void;
/** Mês exibido (modo controlado) — qualquer dia do mês serve */
month?: Date;
/** Mês inicial (modo não controlado). Padrão: mês da data selecionada ou o mês atual */
defaultMonth?: Date;
/** Disparado ao trocar de mês (setas, PageUp/PageDown ou seletor de mês) */
onMonthChange?: (month: Date) => void;
/** Menor data selecionável */
minDate?: Date;
/** Maior data selecionável */
maxDate?: Date;
/** Datas desabilitadas: lista de datas ou função que recebe o dia e devolve `true` para bloquear */
disabledDates?: Date[] | ((date: Date) => boolean);
/** Visão exibida: grade de dias ou grade de meses (modo controlado) */
view?: 'day' | 'month';
/** Visão inicial (modo não controlado) */
defaultView?: 'day' | 'month';
/** Disparado ao alternar entre dias e meses */
onViewChange?: (view: 'day' | 'month') => void;
/** Primeiro dia da semana: 0 = domingo (padrão), 1 = segunda-feira */
weekStartsOn?: 0 | 1;
/** Formato dos dias da semana: `short` (DOM, SEG…) ou `initial` (D, S…) */
weekdayFormat?: 'short' | 'initial';
/** Dias com evento (ex.: feriados): recebem um ponto sob o número */
events?: Date[];
/** Legenda do ponto de evento (ex.: "Feriado nacional"). Só aparece se informada */
legend?: string;
/** Contexto de uso: `inline` (na página) ou `popover` (flutuante, com sombra de elevação) */
context?: 'inline' | 'popover';
/** Desabilita o calendário inteiro (cabeçalho, dias e meses) */
disabled?: boolean;
/** Nome acessível do calendário */
'aria-label'?: string;
className?: string;
```

**Caminho:** `src/components/Calendar/`

---

### Card

Contêiner visual de conteúdo agrupado — apresenta informações relacionadas (mídia, título, texto, ações) em superfície elevada com cantos arredondados grandes.

**Quando usar:**
- Exibir um item de conteúdo como unidade visual coesa: produto, artigo, plano
- Agrupar mídia, título, texto e ações em contexto de listagem ou grid
- Fornecer um contêiner genérico com layout controlado para conteúdo próprio (variant "slot")

**Quando NÃO usar:**
- Resumo de conteúdo com imagem e ação em tamanho compacto — usar ContentCard
- Destacar métricas isoladas — usar KPI Strip
- Exibir linhas de dados — usar Table
- Layout de largura total sem superfície elevada — usar seção ou contêiner plano

**Combina com:** Button, Badge, Avatar, Link

> **Nota:** titleAs define o nível do cabeçalho do título (h2, h3 ou h4; padrão h3) para respeitar a hierarquia da página. A mídia não recebe aria-hidden fixo: quem passa a imagem é responsável pelo texto alternativo, ou marca como decorativa. A variant "slot" troca a área de conteúdo por children livre; a mídia no topo continua disponível.

**Props:**
```typescript
content?: 'simple' | 'slot';
media?: React.ReactNode;
titleText?: string;
titleAs?: 'h2' | 'h3' | 'h4';
subtitle?: boolean;
subtitleText?: string;
paragraphText?: string;
caption?: boolean;
captionText?: string;
actions?: boolean;
secondaryButton?: boolean;
primaryLabel?: string;
secondaryLabel?: string;
onPrimaryAction?: () => void;
onSecondaryAction?: () => void;
```

**Caminho:** `src/components/Card/`

---

### Checkbox

Controle de seleção binária ou indeterminada — marca ou desmarca uma opção de forma independente das demais.

**Quando usar:**
- Selecionar uma opção independente (não mutuamente exclusiva)
- Padrão 'selecionar todos' com estado indeterminado sobre uma lista parcialmente selecionada

**Quando NÃO usar:**
- Seleção mutuamente exclusiva entre opções — usar Radio Button
- Ligar ou desligar algo com efeito imediato — usar Toggle
- Ação de filtro visualmente destacada — usar Chip

**Combina com:** Table, List

> **Nota:** isIndeterminate é aplicado por useEffect na propriedade DOM indeterminate (não existe atributo HTML para isso). size controla a altura da área clicável: small 32px, medium 36px, big 40px; a caixa continua com 16px.

**Props:**
```typescript
label?: string;
isIndeterminate?: boolean;
/** Altura da área clicável: small 32px, medium 36px, big 40px. A caixa continua com 16px. */
size?: 'small' | 'medium' | 'big';
```

**Caminho:** `src/components/Checkbox/`

---

### Chip

Filtro ou tag selecionável — alterna um estado de seleção visualmente destacado, tipicamente em grupos.

**Quando usar:**
- Seleção múltipla de categorias, filtros ou atributos em um grupo
- Tag selecionável dentro de outro componente (ex: chips do InputSelect multi)

**Quando NÃO usar:**
- Ação que dispara uma operação sem estado de seleção — usar Button
- Seleção binária simples fora de contexto de filtro ou grupo — usar Checkbox

**Combina com:** Icon, InputSelect

> **Nota:** Usa role="checkbox" + aria-checked, não aria-pressed: é semântica de seleção, não de alternância de ação. O ícone é opcional (`icon`, por exemplo o funil de filtro) e o selecionado usa `selectedIcon` (check por padrão). Com `reserveIconSpace` o espaço do ícone fica reservado e o chip não muda de largura nem desloca os vizinhos ao alternar; sem ele (`auto`) a largura cresce ao selecionar. No desabilitado selecionado o ícone fica no tom de disabled.

**Props:**
```typescript
label: string;
/** Ícone exibido quando o chip NÃO está selecionado (ex.: ícone de filtro). Opcional. */
icon?: React.ReactNode;
/** Ícone exibido quando o chip está selecionado. Padrão: check. */
selectedIcon?: React.ReactNode;
/** Reserva o espaço do ícone mesmo sem ícone visível, evitando mudar a largura ao alternar a seleção. */
reserveIconSpace?: boolean;
isSelected?: boolean;
isDisabled?: boolean;
onChange?: (isSelected: boolean) => void;
```

**Caminho:** `src/components/Chip/`

---

### ContextSwitch

Seletor compacto que mostra o contexto atual (empresa, loja, conta ou ambiente) e permite alternar entre os contextos disponíveis. Exibe só o nome do contexto atual; a descrição de cada opção (ex.: CNPJ) aparece apenas na lista que ele abre.

**Quando usar:**
- Alternar entre empresas, lojas, contas ou ambientes dentro do mesmo produto
- Mostrar claramente em qual contexto o usuário está trabalhando

**Quando NÃO usar:**
- Filtros de listagem — usar Dropdown
- Navegação entre páginas — usar MenuGlobal ou Tabs
- Seleção em formulário com rótulo e validação — usar InputSelect
- Trocar de produto — usar Product Switch

**Combina com:** List, Icon, MenuGlobal, Avatar

> **Nota:** O gatilho mostra só o nome do contexto atual; a descrição existe apenas na List aberta (a mesma de Dropdown e InputSelect). Sem label visível, o nome acessível vem de aria-label ("Contexto: <nome>"). O valor é sempre único. O estado focused do Figma aparece com a lista aberta. A cor do ícone segue o texto via currentColor (o Figma só define shape color para enabled e focused).

**Props:**
```typescript
/** Contextos disponíveis */
options?: ContextSwitchOption[];
/** Valor do contexto atual (controlado) */
value?: string;
/** Disparado ao escolher outro contexto */
onChange?: (value: string) => void;
/** Ícone à esquerda do nome do contexto (ReactNode; use currentColor) */
leadingIcon?: React.ReactNode;
/** Ícone de chevron — usa o Icon interno por padrão */
chevronIcon?: React.ReactNode;
/** Texto exibido quando nenhum contexto está selecionado */
placeholder?: string;
/** Desabilita o gatilho */
disabled?: boolean;
/** Rótulo acessível. Padrão: "Contexto: <nome atual>" */
'aria-label'?: string;
/** Classe CSS adicional para o wrapper */
className?: string;
```

**Caminho:** `src/components/ContextSwitch/`

---

### Drawer

Painel lateral que desliza sobre a página para mostrar conteúdo ou tarefas secundárias sem sair do contexto atual.

**Quando usar:**
- Exibir detalhes, filtros ou um formulário curto ligado a um item da tela atual
- Conteúdo mais longo que cabe num Modal, mantendo a página visível ao fundo
- Painel com mídia de destaque (variante media) acima do conteúdo

**Quando NÃO usar:**
- Confirmação rápida de uma ação destrutiva — usar AlertDialog
- Tarefa curta e centralizada que interrompe o fluxo — usar Modal
- Mensagem informativa passageira — usar Toast ou Alert Bar

**Combina com:** Overlay, Button, ButtonIcon

> **Nota:** Abre pela direita (raio de 24px só nos cantos esquerdos), com 25rem de largura mínima. Usa role="dialog" com aria-modal e foco preso; o foco inicial vai para o botão fechar, e volta ao elemento que abriu ao fechar. A variante simple usa um espaço de 80px no topo para o botão fechar; a media usa a área de mídia de 400px de altura, sobre a qual o botão fechar flutua. O body é um slot livre.

**Props:**
```typescript
/** Controla a visibilidade. Fechado, nada é renderizado. */
open: boolean;
/** `media` mostra a área de mídia (400px de altura) no topo; `simple` reserva só o espaço do botão fechar. */
content?: 'simple' | 'media';
/** Título do painel. */
title: React.ReactNode;
/** Texto de apoio abaixo do título. */
subtitle?: React.ReactNode;
/** Mídia de destaque (imagem, vídeo). Só é renderizada na variante `media`. */
media?: React.ReactNode;
/** Corpo do painel. Slot livre; rola internamente quando excede a altura. */
children?: React.ReactNode;
/** Ações do rodapé (botões), alinhadas ao fim. */
actions?: React.ReactNode;
/** Chamado ao clicar no botão fechar, no fundo (overlay) ou pressionar Escape. */
onClose?: () => void;
/** Rótulo acessível do botão fechar. */
closeLabel?: string;
```

**Caminho:** `src/components/Drawer/`

---

### Dropdown

Gatilho compacto em formato pill que abre uma lista de opções, para filtros e ações de toolbar. Não tem label visível.

**Quando usar:**
- Filtrar ou ordenar uma listagem a partir de uma barra de ferramentas
- Escolher uma opção (single) ou várias (multi) em contexto compacto, como paginação ou cabeçalho de tabela

**Quando NÃO usar:**
- Campo de formulário com rótulo e validação — usar InputSelect
- Poucas opções sempre visíveis e exclusivas — usar RadioButton
- Ação que dispara uma operação — usar Button

**Combina com:** InputSearch, Chip, Table, List

> **Nota:** variant define single ou multi; em multi cada item tem Checkbox e o valor é um array, então value e onChange são um discriminated union. Sem label visível, aria-label é obrigatório. Implementa combobox + listbox + option com setas, Enter, Space, Escape e fechamento ao clicar fora, reaproveitando a lógica de lista do InputSelect.

**Props:**
```typescript
variant?: 'single';
value?: string;
defaultValue?: string;
onChange?: (value: string) => void;
```

**Caminho:** `src/components/Dropdown/`

---

### Icon

Renderiza um ícone SVG inline do inventário do design system, com controle de tamanho e cor via props.

**Quando usar:**
- Qualquer ícone dentro de outro componente do DS (leadIcon, actionIcon, chevron etc.)
- Ícone standalone em conteúdo de produto, sempre com aria-label quando carregar significado

**Quando NÃO usar:**
- Logotipo da marca — usar Logo
- Ícone de produto na sidebar de navegação — usar ProdutosOlistIcons
- Ícone fora do inventário — não crie SVG solto no consumidor; adicione ao inventário do Icon primeiro

**Combina com:** Button, Chip, InputText, InputPassword, InputSearch, InputSelect

> **Nota:** o SVG interno já usa currentColor — a prop color funciona em todos os estados de hover/active/disabled do componente pai sem re-render do SVG.

**Props:**
```typescript
name: IconName;
size?: number;
color?: string;
className?: string;
'aria-label'?: string;
```

**Caminho:** `src/components/Icon/`

---

### InputDate

Campo de data que aceita digitação no formato DD/MM/AAAA e abre um calendário como seletor.

**Quando usar:**
- Informar uma data específica: vencimento, emissão, nascimento
- Filtros de período combinando dois campos de data

**Quando NÃO usar:**
- Datas relativas como "últimos 7 dias" — usar Chip ou Dropdown de períodos
- Texto livre — usar InputText

**Combina com:** Calendar, Tooltip

> **Nota:** Campo com máscara DD/MM/AAAA (insere as barras sozinho) e validação de data real, incluindo ano bissexto. value é uma string DD/MM/AAAA e onChange recebe (valor, Date | null). O slot calendar recebe o Calendar em um popover abaixo do campo, aberto no foco e fechado com Escape ou clique fora; open e onOpenChange permitem controlar. Sem o slot funciona só com digitação. O ícone de calendário é decorativo. Não existem tokens input-date*: usa input-base-* e, no popover, calendar-control-*. Informe o formato no texto de apoio.

**Props:**
```typescript
/** Texto do label acima do campo */
label?: string;
/** Placeholder exibido quando o campo está vazio */
placeholder?: string;
/** Exibe o texto de apoio abaixo do campo */
hasSupport?: boolean;
/** Texto de apoio (padrão: dica do formato DD/MM/AAAA) */
supportText?: string;
/** Exibe ícone de tooltip ao lado do label */
hasTooltip?: boolean;
/** Texto do tooltip */
tooltipText?: string;
/** Estado de erro — sobrepõe estilos de borda e apoio */
isError?: boolean;
/** Desabilita o campo */
isDisabled?: boolean;
/** Ícone decorativo à direita (ReactNode). Padrão: calendário */
icon?: React.ReactNode;
/** Conteúdo do popover (ex.: Calendar), exibido abaixo do campo */
calendar?: React.ReactNode;
/** Valor controlado no formato DD/MM/AAAA */
value?: string;
/** Valor inicial (modo não controlado) no formato DD/MM/AAAA */
defaultValue?: string;
/** Disparado ao digitar; `date` só vem preenchido quando a data completa é válida e está no intervalo */
onChange?: (value: string, date: Date | null) => void;
/** Menor data aceita */
min?: Date;
/** Maior data aceita */
max?: Date;
/** Controla a abertura do popover */
open?: boolean;
/** Abertura inicial do popover (modo não controlado) */
defaultOpen?: boolean;
/** Disparado quando o popover pede para abrir ou fechar */
onOpenChange?: (open: boolean) => void;
className?: string;
```

**Caminho:** `src/components/InputDate/`

---

### InputEmail

Campo de e-mail de linha única, com teclado e preenchimento automático apropriados e validação opcional de formato.

**Quando usar:**
- Capturar o e-mail de acesso, contato ou notificação
- Cadastro e recuperação de conta, em que o formato precisa ser validado

**Quando NÃO usar:**
- Texto livre — usar InputText
- Senha — usar InputPassword, que oculta o valor
- Vários e-mails de uma vez — usar um campo de tags

**Combina com:** InputPassword, Button, Tooltip

> **Nota:** Wrapper de InputText: type="email", autoComplete="email", inputMode="email" e placeholder de e-mail por padrão. Com validateOnBlur, formato inválido ativa isError e o texto de apoio "Informe um e-mail válido" (sobrescrevível). O sufixo "@email.com" do Figma é tratado como ilustração do placeholder e não é implementado. O placeholder não substitui o label.

**Props:**
```typescript
/** Valida o formato do e-mail ao sair do campo (blur) */
validateOnBlur?: boolean;
/** Mensagem exibida quando o formato do e-mail é inválido */
invalidMessage?: string;
```

**Caminho:** `src/components/InputEmail/`

---

### InputFile

Área para anexar um arquivo por seleção ou arrastando e soltando, mostrando o arquivo escolhido e permitindo removê-lo.

**Quando usar:**
- Anexar documentos, comprovantes e imagens a um cadastro
- Importar um arquivo de planilha ou catálogo

**Quando NÃO usar:**
- Upload em massa com fila de acompanhamento — usar uma tela de importação dedicada
- Escolher uma opção de lista — usar InputSelect

**Combina com:** ButtonIcon, Tooltip, Badge

> **Nota:** Entrega um único arquivo (sem múltiplos, lista ou progresso, que o Figma não desenha). Clique, Enter e Espaço abrem o seletor nativo; arrastar e soltar também. Informe formatos aceitos e tamanho máximo no texto de apoio; accept e maxSize validam e o erro nunca depende só da cor. No estado preenchido há um ButtonIcon "Remover arquivo". O arquivo anexado é anunciado com aria-live="polite".

**Props:**
```typescript
/** Texto do label acima da área de envio */
label?: string;
/** Texto exibido enquanto nenhum arquivo foi escolhido */
placeholder?: string;
/** Exibe o texto de apoio abaixo da área (formatos aceitos e tamanho máximo) */
hasSupport?: boolean;
/** Texto de apoio */
supportText?: string;
/** Exibe ícone de tooltip ao lado do label */
hasTooltip?: boolean;
/** Texto do tooltip */
tooltipText?: string;
/** Formatos aceitos, no mesmo formato do atributo `accept` nativo (ex.: ".pdf,image/*") */
accept?: string;
/** Tamanho máximo do arquivo, em bytes */
maxSize?: number;
/** Arquivo controlado (use `null` para vazio) */
value?: File | null;
/** Arquivo inicial no modo não controlado */
defaultValue?: File | null;
/** Disparado ao anexar (File) ou remover (null) o arquivo */
onChange?: (file: File | null) => void;
/** Disparado quando o arquivo é recusado por formato ('tipo') ou tamanho ('tamanho') */
onError?: (motivo: InputFileErrorReason) => void;
/** Estado de erro — sobrepõe estilos de borda, fundo e apoio */
isError?: boolean;
/** Desabilita o campo */
isDisabled?: boolean;
/** Ícone padrão (ReactNode) */
icon?: React.ReactNode;
/** Ícone do estado preenchido (ReactNode) */
filledIcon?: React.ReactNode;
/** Ícone do estado de erro (ReactNode) */
errorIcon?: React.ReactNode;
/** Nome acessível do botão que remove o arquivo */
removeLabel?: string;
className?: string;
id?: string;
name?: string;
```

**Variantes:**
```typescript
type InputFileErrorReason = 'tipo' | 'tamanho'
```

**Caminho:** `src/components/InputFile/`

---

### InputParagraph

Campo de texto de várias linhas para observações, descrições e mensagens, com altura definida pela quantidade de linhas (2 a 5) e contador de caracteres opcional.

**Quando usar:**
- Descrições, observações, mensagens e comentários
- Conteúdo com limite de caracteres, usando o contador

**Quando NÃO usar:**
- Informação de uma linha — usar InputText
- Edição de texto formatado (negrito, listas) — usar um editor de texto rico

**Combina com:** Button, Tooltip, InputText

> **Nota:** rows (2, 3, 4 ou 5) define a altura pelos tokens input-paragraph-N-lines-height (64/80/96/108). O contador mostra usado/limite e exige maxLength; passar do limite coloca o campo em erro, sem bloquear a colagem. O contador é anunciado com aria-live="polite" e some quando o campo está desabilitado. Estende os atributos nativos de textarea.

**Props:**
```typescript
/** Texto do label acima do campo */
label?: string;
/** Placeholder exibido quando o campo está vazio */
placeholder?: string;
/** Quantidade de linhas visíveis — define a altura do campo (2, 3, 4 ou 5) */
rows?: 2 | 3 | 4 | 5;
/** Limite de caracteres. Não bloqueia a digitação nem a colagem: ao exceder, o campo entra em erro */
maxLength?: number;
/** Exibe o contador `usado/limite` (requer maxLength) */
hasCounter?: boolean;
/** Exibe o texto de suporte abaixo do campo */
hasSupport?: boolean;
/** Texto de suporte */
supportText?: string;
/** Exibe ícone de tooltip ao lado do label */
hasTooltip?: boolean;
/** Texto do tooltip */
tooltipText?: string;
/** Estado de sucesso — sobrepõe estilos de borda e suporte */
isSuccess?: boolean;
/** Estado de erro — sobrepõe estilos de borda e suporte */
isError?: boolean;
/** Desabilita o campo */
isDisabled?: boolean;
/** Valor controlado */
value?: string;
/** Callback disparado ao digitar */
onChange?: (value: string) => void;
className?: string;
```

**Caminho:** `src/components/InputParagraph/`

---

### InputPassword

Campo de senha com toggle de visibilidade, suportando ícone de lead, tooltip e estados de validação.

**Quando usar:**
- Campo de senha em formulários de login, cadastro ou alteração de senha

**Quando NÃO usar:**
- Campo de texto comum sem necessidade de ocultar valor — usar InputText
- Fluxo de cadastro/alteração de senha sem passar autoComplete="new-password" (o default é "current-password", pensado para login)

**Combina com:** Icon

> **Nota:** isPasswordVisible/onVisibilityToggle são opcionais — sem eles o componente gerencia a visibilidade internamente (uncontrolled).

**Props:**
```typescript
/** Texto do label acima do campo */
label?: string;
/** Placeholder exibido quando o campo está vazio */
placeholder?: string;
/** Ícone à esquerda dentro do campo */
leadIcon?: React.ReactNode;
/** Exibe o texto de suporte abaixo do campo */
hasSupport?: boolean;
/** Texto de suporte */
supportText?: string;
/** Exibe ícone de tooltip ao lado do label */
hasTooltip?: boolean;
/** Texto do tooltip */
tooltipText?: string;
/** Estado de sucesso — sobrepõe estilos de borda e suporte */
isSuccess?: boolean;
/** Estado de erro — sobrepõe estilos de borda e suporte */
isError?: boolean;
/** Desabilita o campo */
isDisabled?: boolean;
/** Visibilidade controlada externamente (senha visível = true) */
isPasswordVisible?: boolean;
/** Callback disparado ao alternar visibilidade */
onVisibilityToggle?: (isVisible: boolean) => void;
/** Valor controlado */
value?: string;
/** Callback disparado ao digitar */
onChange?: (value: string) => void;
className?: string;
```

**Caminho:** `src/components/InputPassword/`

---

### InputSearch

Campo de busca com borda pill e botão de ícone embutido para buscar.

**Quando usar:**
- Busca textual dentro de uma tela ou de um componente de listagem ou tabela
- Disparar a busca por clique no ícone ou por Enter

**Quando NÃO usar:**
- Campo de texto genérico sem ação de busca — usar InputText
- Filtro por seleção de opções pré-definidas — usar InputSelect ou Dropdown

**Combina com:** ButtonIcon, Chip, Table

> **Nota:** onSearch dispara tanto pelo clique no botão quanto pelo Enter; não duplique o handler no consumidor. Escape limpa o campo. O contêiner tem role="search". Estende os atributos nativos de input (name, autoFocus, onFocus...) e funciona controlado ou não controlado.

**Props:**
```typescript
/** Texto do label acima do campo */
label?: string;
/** Placeholder exibido quando o campo está vazio */
placeholder?: string;
/** Exibe o texto de suporte abaixo do campo */
support?: boolean;
/** Texto de suporte */
supportText?: string;
/** Valor controlado do input. Se omitido, o campo funciona não controlado */
value?: string;
/** Valor inicial no modo não controlado */
defaultValue?: string;
/** Callback disparado ao digitar ou ao limpar com Escape */
onChange?: (value: string) => void;
/** Callback disparado ao acionar a busca (botão ou Enter) */
onSearch?: (value: string) => void;
/** Desabilita o campo */
isDisabled?: boolean;
className?: string;
```

**Caminho:** `src/components/InputSearch/`

---

### InputSelect

Campo de seleção com quatro modos (single, multi, autocomplete, multi-autocomplete), implementando o padrão ARIA combobox/listbox com navegação completa por teclado.

**Quando usar:**
- Selecionar um ou mais valores de uma lista de opções, com ou sem busca
- Lista de opções grande o suficiente para justificar autocomplete

**Quando NÃO usar:**
- Poucas opções (~5) sempre visíveis e mutuamente exclusivas — usar Radio
- Seleção múltipla curta e sempre visível — usar grupo de Checkbox
- Campo de texto livre sem opções pré-definidas — usar InputText

**Combina com:** Icon, Chip

> **Nota:** selectType é um discriminated union (Single vs Multi) — value/onChange mudam de tipo (string vs string[]) conforme o modo; deixe o TypeScript inferir pelo selectType, não force cast manual.

**Props:**
```typescript
selectType?: 'single' | 'autocomplete';
value?: string;
onChange?: (value: string) => void;
```

**Caminho:** `src/components/InputSelect/`

---

### InputText

Campo de texto de linha única — label, ícone de lead, tooltip, texto de suporte e estados de validação.

**Quando usar:**
- Entrada de texto livre de linha única (nome, e-mail, campo genérico de formulário)

**Quando NÃO usar:**
- Campo de senha — usar InputPassword
- Campo com ação de busca embutida — usar InputSearch
- Seleção de opções pré-definidas — usar InputSelect

**Combina com:** Icon

**Props:**
```typescript
/** Texto do label acima do campo */
label?: string;
/** Placeholder exibido quando o campo está vazio */
placeholder?: string;
/** Ícone à esquerda dentro do campo */
leadIcon?: React.ReactNode;
/** Exibe o texto de suporte abaixo do campo */
hasSupport?: boolean;
/** Texto de suporte */
supportText?: string;
/** Exibe ícone de tooltip ao lado do label */
hasTooltip?: boolean;
/** Texto do tooltip */
tooltipText?: string;
/** Estado de sucesso — sobrepõe estilos de borda e suporte */
isSuccess?: boolean;
/** Estado de erro — sobrepõe estilos de borda e suporte */
isError?: boolean;
/** Desabilita o campo */
isDisabled?: boolean;
/** Valor controlado */
value?: string;
/** Callback disparado ao digitar */
onChange?: (value: string) => void;
className?: string;
```

**Caminho:** `src/components/InputText/`

---

### InputToken

Campo de código com uma caixa por caractere, para códigos de verificação de uso único enviados por SMS, e-mail ou aplicativo.

**Quando usar:**
- Confirmar um código enviado por SMS, e-mail ou aplicativo autenticador

**Quando NÃO usar:**
- Senha ou texto livre — usar InputPassword ou InputText
- Códigos longos com letras e símbolos — usar InputText

**Combina com:** Button, Link, Tooltip

> **Nota:** length define o número de caixas (padrão 6, caixas de 40px com gap 8). Aceita só dígitos por padrão; characters="alphanumeric" libera letras. O foco avança ao digitar, Backspace apaga e volta, setas movem entre caixas e colar distribui o código completo. Usa autocomplete="one-time-code". Grupo com role="group" e cada caixa com aria-label "dígito N de M". onComplete dispara ao preencher todas.

**Props:**
```typescript
/** Texto do label acima das caixas */
label?: string;
/** Quantidade de caixas (um caractere por caixa) */
length?: number;
/** Valor controlado */
value?: string;
/** Valor inicial (modo não controlado) */
defaultValue?: string;
/** Callback disparado a cada alteração do código */
onChange?: (value: string) => void;
/** Callback disparado ao preencher todas as caixas */
onComplete?: (value: string) => void;
/** Tipo de caractere aceito: só dígitos ou letras e dígitos */
characters?: 'numeric' | 'alphanumeric';
/** Exibe o texto de apoio abaixo das caixas */
hasSupport?: boolean;
/** Texto de apoio */
supportText?: string;
/** Exibe ícone de tooltip ao lado do label */
hasTooltip?: boolean;
/** Texto do tooltip */
tooltipText?: string;
/** Estado de sucesso */
isSuccess?: boolean;
/** Estado de erro */
isError?: boolean;
/** Desabilita o campo */
isDisabled?: boolean;
/** Nome enviado em formulários (campo oculto com o código completo) */
name?: string;
className?: string;
id?: string;
```

**Caminho:** `src/components/InputToken/`

---

### ItensMenuGlobal

Sub-componente do MenuGlobal que renderiza a barra lateral de navegação hierárquica do ERP. Exibe o painel primário com os módulos de 1º nível (Vendas, Produtos, Suprimentos, Serviços, Finanças, Contatos, Relatórios) e um painel secundário com os sub-itens do módulo ativo, organizados em seções. Ativo somente quando o produto selecionado no MenuGlobal for 'Sistema ERP'.

**Quando usar:**
- Dentro do MenuGlobal, quando o produto ativo for 'Sistema ERP'
- Como complemento à navegação global para expor a hierarquia de módulos ERP e seus sub-itens
- Quando o usuário quer fixar o submenu de um módulo (toggle 'Fixar menu' → estado fixo, somente painel secundário visível)

**Quando NÃO usar:**
- Fora do MenuGlobal ou de forma isolada — é um sub-componente, não uma navegação autônoma
- Quando o produto ativo não for 'Sistema ERP' — os demais produtos não têm este painel lateral
- Em layouts mobile ou responsivos — projetado exclusivamente para desktop (min 1440px)

**Combina com:** MenuGlobal, Icon, Toggle

> **Nota:** No estado 'fixo', o painel primário é ocultado e o secundário ocupa 248px com ícone de seta (back) + nome do módulo no cabeçalho — permite voltar ao painel primário. O conteúdo dos grupos e sub-itens é hardcoded nesta versão inicial, espelhando os módulos reais do ERP Olist.

**Props:**
```typescript
/** Módulo ERP ativo — define a seleção no painel primário e o conteúdo do painel secundário. */
moduloAtivo?: ModuloERP;
/** Estado do painel lateral. Quando não fornecido, o componente gerencia internamente. */
estado?: EstadoMenu;
/** Callback acionado ao clicar em um módulo de 1º nível. */
onModuloSelect?: (modulo: ModuloERP) => void;
/** Callback acionado ao alternar o toggle "Fixar menu". */
onFixarToggle?: (fixado: boolean) => void;
/** Callback acionado ao clicar no botão voltar no estado fixo. */
onVoltar?: () => void;
className?: string;
```

**Variantes:**
```typescript
type EstadoMenu = 'fechado' | 'aberto' | 'fixo'
```

**Caminho:** `src/components/ItensMenuGlobal/`

---

### Link

Navegação para outra página ou âncora, sem efeito colateral. Renderiza um <a> com href.

**Quando usar:**
- Levar a pessoa para outra tela, seção ou recurso externo
- Referência inline dentro de parágrafo ou texto de apoio (variant="paragraph" ou "description")
- Navegação perigosa ou irreversível — usar intent="danger"

**Quando NÃO usar:**
- Disparar uma operação que muda estado — usar Button
- Ação de destaque visual na tela — usar Button tertiary

**Combina com:** Icon, Button, Breadcrumb

> **Nota:** variant define o tamanho do texto: paragraph 16/24 e description 14/24. Estado disabled usa aria-disabled e remove o href, porque <a> não tem disabled nativo. Não usar a prop type, que é atributo nativo de <a>.

**Props:**
```typescript
variant?: 'paragraph' | 'description';
intent?: 'default' | 'danger';
disabled?: boolean;
leadIcon?: React.ReactNode;
actionIcon?: React.ReactNode;
```

**Caminho:** `src/components/Link/`

---

### List

Lista de opções em popover, base de seleção do InputSelect, do Dropdown e do Context Switch. Suporta seleção única, múltipla e autocomplete, com ícone e descrição por item.

**Quando usar:**
- Oferecer opções dentro de um Select, Dropdown ou Context Switch
- Listas de até 10 itens visíveis, com rolagem para o restante

**Quando NÃO usar:**
- Menu de navegação — usar MenuGlobal
- Muitos itens sem busca — combinar com autocomplete

**Combina com:** InputSelect, Dropdown, Checkbox, Icon

> **Nota:** A abertura, o foco e o fechamento são do componente pai; List só renderiza role="listbox" (aria-multiselectable no modo multiple) e itens role="option" com aria-selected. Itens têm 40px e, com descrição, 48px. Em multiple cada item traz o Checkbox. Dropdown e InputSelect continuam com a lista interna deles por enquanto.

**Props:**
```typescript
/** Texto principal do item */
label: string;
/** Ícone à esquerda do texto (ReactNode; use currentColor nos SVGs) */
icon?: React.ReactNode;
/** Texto secundário abaixo do rótulo */
description?: string;
/** Item selecionado (seleção única: fundo e texto de destaque) */
selected?: boolean;
/** Item desabilitado */
disabled?: boolean;
/** Mostra o Checkbox (modo múltiplo) com este estado de marcação */
checked?: boolean;
/** Item com o foco virtual (navegação por teclado controlada pelo pai) */
active?: boolean;
className?: string;
```

**Caminho:** `src/components/List/`

---

### Logo

Logotipo Olist em três variantes de tamanho/composição, usado para identificar a marca em telas e componentes de navegação.

**Quando usar:**
- Identificação de marca em telas principais (default)
- Headers compactos e barras de navegação estreitas (simple)
- Espaços muito reduzidos como favicon ou avatar (symbol)

**Quando NÃO usar:**
- Ícone de produto específico na sidebar — usar ProdutosOlistIcons
- Zona B (Top Bar) do harness ERP/Envios/Hub/Conta Digital — o logo já vem embutido no Menu Global, não duplicar (ver decisions/ux-design/COMPONENTES_POR_ZONA.md)

> **Nota:** renderiza como role="img" com aria-label — os SVGs internos são puramente decorativos (alt="").

**Props:**
```typescript
/** Variante de tamanho do logo. */
size?: 'default' | 'simple' | 'symbol';
```

**Caminho:** `src/components/Logo/`

---

### MenuGlobal

Sidebar de navegação global contraída (56px) da plataforma Olist. Exibe os ícones de todos os produtos disponíveis e as ações de conta do usuário, permitindo alternância rápida entre produtos sem expandir o menu.

**Quando usar:**
- Zona A do layout em qualquer produto Olist (ERP, Hub, PDV, Conta Digital, Envios, Ecommerce, Crédito, Agentes de IA)
- Sidebar no estado contraído (icon-only) — espaço horizontal limitado ou preferência do usuário pela visão compacta
- Sempre que houver necessidade de indicar qual produto está ativo via destaque visual no ícone correspondente

**Quando NÃO usar:**
- Navegação interna dentro de um produto (seções e sub-páginas) — usar o painel secundário do ItensMenuGlobal
- Telas mobile sem adaptação responsiva (menu bottom-sheet ou hamburger são mais adequados)
- Menus de navegação ad-hoc sem relação com os produtos Olist — usar primitivos de layout direto

**Combina com:** ProdutosOlistIcons, Logo

> **Nota:** O `produtoSelecionado` aceita tanto produtos (mapeia para ProdutosOlistIcons state='active') quanto itens do rodapé ('Menu do Usuario', 'Notificacoes', 'Configuracoes', 'Central de Ajuda'). A versão expandida (248px com labels) é um componente separado. A prop `produtos` permite ocultar produtos não contratados pelo tenant.

**Props:**
```typescript
/** Lista de produtos a exibir. Padrão: todos os 8 produtos Olist. */
produtos?: ProdutoOlist[];
/** Produto ou funcionalidade atualmente ativa (controlado externamente). */
produtoSelecionado?: ProdutoSelecionado;
/** Monograma de até 2 caracteres exibido no círculo do usuário. */
avatarLabel?: string;
/** URL da foto do usuário (círculo superior, 32×32). */
avatarImageUrl?: string;
/** URL do logo da empresa (círculo inferior, 28×28, sobreposto 7px ao do usuário). */
companyLogoUrl?: string;
/** Monograma de até 2 caracteres para o logo da empresa quando companyLogoUrl não fornecida. */
companyLogoLabel?: string;
/** Exibe badge de notificação no ícone de sino. */
notificacoesPendentes?: boolean;
/** Callback disparado ao clicar em qualquer item de navegação. */
onNavigate?: (destino: ProdutoSelecionado) => void;
/** Zera o border-radius do lado direito quando há painel lateral adjacente (ex: ItensMenuGlobal). */
panelAdjacenteAberto?: boolean;
/** Quando o painel adjacente está fixado no layout (não flyout), o pill logo (N0) volta a ficar visível. */
panelFixado?: boolean;
className?: string;
```

**Caminho:** `src/components/MenuGlobal/`

---

### Modal

Janela centralizada que interrompe o fluxo para uma tarefa curta ou formulário, escurecendo o resto da tela.

**Quando usar:**
- Tarefa curta e focada que precisa de decisão ou preenchimento antes de continuar
- Formulário pequeno que não justifica uma nova página
- Conteúdo de apoio que exige atenção total da pessoa

**Quando NÃO usar:**
- Confirmação de ação destrutiva — usar AlertDialog
- Conteúdo longo ou que precisa da página visível ao fundo — usar Drawer
- Aviso passageiro — usar Toast ou Alert Bar

**Combina com:** Overlay, Button, ButtonIcon, Card

> **Nota:** Usa a superfície de card-color-default sobre o Overlay, com role="dialog", aria-modal, foco preso e Escape para fechar. Largura mínima de 280px (modal-size-min-width); título, conteúdo e ações são slots.

**Props:**
```typescript
/** Controla a visibilidade. Fechado, nada é renderizado. */
open: boolean;
/** Título da janela. Descreve a tarefa em uma frase curta. */
title: React.ReactNode;
/** Corpo da janela. Slot livre (texto, formulário); rola internamente quando excede a altura. */
children?: React.ReactNode;
/** Ações do rodapé (botões), alinhadas ao fim. */
actions?: React.ReactNode;
/** Substitui o botão fechar padrão. Se usar o seu, ele recebe o foco inicial. */
closeButton?: React.ReactNode;
/** Chamado ao clicar no botão fechar, no fundo (overlay) ou pressionar Escape. */
onClose?: () => void;
/** Rótulo acessível do botão fechar padrão. */
closeLabel?: string;
```

**Caminho:** `src/components/Modal/`

---

### NotificationCard

Card de uma notificação da central de notificações (ERP e Conta Digital): mostra criticidade, origem, data, mensagem e ações, e indica se já foi lida.

**Quando usar:**
- Listar um evento individual na central de notificações (Pix recebido, boleto vencendo, falha de integração)
- A notificação precisa comunicar criticidade (informativa, positiva, atenção ou crítica) e estado de leitura
- O usuário precisa agir direto do card: ver detalhes, executar uma ação ou marcar como lida/dispensar

**Quando NÃO usar:**
- Feedback imediato após uma ação do usuário — usar Toast
- Aviso persistente no topo da página ou de uma seção — usar Alert Bar / Notice Bar
- Mensagem que bloqueia o fluxo e exige decisão — usar Alert Dialog ou Modal
- Várias notificações do mesmo tipo em sequência (ex.: vários Pix) — usar NotificationStack para agrupar
- Card genérico de conteúdo — usar Card ou Content Card

**Combina com:** NotificationStack (agrupa cards do mesmo tipo), ButtonIcon (gatilho do menu ⋯), Icon (ícone de criticidade, relógio do prazo), Bell (ponto de entrada da central)

> **Nota:** Lida vs. não lida é por fundo: não lida usa surface/container + ponto azul no ícone; lida usa surface/system e título em texto secundário. Barra lateral de 4px só em warning (yellow-500) e negative (red-500); as demais severidades não têm barra. O menu abre à esquerda do gatilho (240px) com 'Marcar como lida/não lida' (alterna conforme `read`) e 'Dispensar notificação'. O conteúdo reserva 44px à direita para o gatilho do menu.

**Props:**
```typescript
severity?: NotificationSeverity;
isRead?: boolean;
icon?: React.ReactNode;
product?: string;
user?: string;
dateTime: string;
title: string;
body?: React.ReactNode;
value?: string;
valueDetail?: string;
deadline?: string;
status?: string;
linkLabel?: string;
linkHref?: string;
onLinkClick?: React.MouseEventHandler<HTMLElement>;
actions?: React.ReactNode;
menuItems?: NotificationCardMenuItem[];
isMenuOpen?: boolean;
onMenuOpenChange?: (isOpen: boolean) => void;
onToggleRead?: () => void;
onDismiss?: () => void;
menuLabel?: string;
```

**Variantes:**
```typescript
type NotificationSeverity = 'informative' | 'positive' | 'warning' | 'negative'
```

**Caminho:** `src/components/NotificationCard/`

---

### NotificationStack

Agrupa notificações do mesmo tipo (ex.: Pix recebidos) em um card-resumo empilhado que expande para a lista de cards individuais.

**Quando usar:**
- Várias notificações do mesmo tipo chegam em sequência e poluiriam a central (Pix recebidos no dia)
- O usuário precisa do resumo (quantidade, total, tarifas) antes de abrir o detalhe
- A central precisa indicar se o grupo tem itens ainda não lidos

**Quando NÃO usar:**
- Há apenas uma notificação — usar NotificationCard direto
- As notificações são de tipos diferentes ou criticidades diferentes — listar cada uma como NotificationCard
- Agrupar por data, não por tipo — usar cabeçalho de seção da lista
- Conteúdo agrupado que não é notificação — usar Accordion

**Combina com:** NotificationCard (itens do grupo expandido), Link (mostrar todos / mostrar menos)

> **Nota:** Recolhido: card-resumo com duas camadas atrás (a mais larga na frente), 16px de respiro inferior. Expandido: cabeçalho com título do grupo + 'mostrar menos', cards recuados 36px com linha-guia vertical de 2px. `leitura=mixed` pinta as camadas atrás com tons de neutro/surface-system e o último card como lido. No DS, a variante `mixed` depende de os itens carregarem seu próprio estado de leitura.

**Props:**
```typescript
groupTitle: string;
summary: React.ReactElement<NotificationCardProps>;
children: React.ReactNode;
isExpanded?: boolean;
defaultExpanded?: boolean;
onExpandedChange?: (isExpanded: boolean) => void;
expandLabel?: string;
collapseLabel?: string;
```

**Caminho:** `src/components/NotificationStack/`

---

### Overlay

Camada translúcida que cobre a tela atrás de um conteúdo modal, escurecendo o fundo e isolando a interação.

**Quando usar:**
- Atrás de Drawer, Modal ou AlertDialog para destacar o conteúdo em primeiro plano
- Bloquear a interação com a página enquanto uma decisão ou tarefa está aberta

**Quando NÃO usar:**
- Conteúdo que não bloqueia a página (tooltip, popover, menu) — não usar overlay
- Esmaecer um item desabilitado — usar o estado disabled do próprio componente

**Combina com:** Drawer, Modal, AlertDialog

> **Nota:** É apenas a camada visual: não gerencia foco, scroll nem Escape, que ficam com o componente modal que a usa. Tem aria-hidden, pois é decorativo. Se aceitar onClick, o clique no fundo fecha o conteúdo, mas o AlertDialog não deve usar isso (exige decisão).

**Props:**
```typescript
/** Chamado ao clicar no fundo escurecido. Cliques nos filhos não disparam. */
onClick?: React.MouseEventHandler<HTMLDivElement>;
/** Conteúdo modal (painel, diálogo) exibido acima do fundo. */
children?: React.ReactNode;
```

**Caminho:** `src/components/Overlay/`

---

### Pagination

Navegação entre páginas de uma listagem: mostra o indicador "Página X de Y", os números das páginas com reticências, botões anterior/próximo e um seletor para pular para uma página específica.

**Quando usar:**
- Listas e tabelas com muitos registros em que o usuário precisa voltar a um ponto específico
- Rodapé de Table, List ou Dataset com conjunto de dados paginado
- Quando o usuário precisa saber a posição atual e o total de páginas

**Quando NÃO usar:**
- Poucos registros — mostrar tudo sem paginar
- Feeds de rolagem contínua — usar carregamento progressivo
- Navegação entre etapas de um fluxo — usar Stepper
- Troca entre seções ou visões do mesmo conteúdo — usar SegmentedButton ou Tabs

**Combina com:** Table, List, Dropdown

> **Nota:** Componente controlado: page é 1-based e o estado fica com o consumidor. Reticências calculadas por siblingCount (padrão 1), mantendo sempre primeira e última página. O seletor "escolher página" lista 1..pageCount e serve para pular de página, não para itens por página. Previous e next ficam disabled na primeira e na última página. Com pageCount <= 1 o componente não renderiza.

**Props:**
```typescript
/** Página atual (a partir de 1) */
page: number;
/** Total de páginas. Com 1 ou menos, o componente não renderiza */
pageCount: number;
/** Chamado com o número da página escolhida */
onPageChange?: (page: number) => void;
/** Quantas páginas mostrar de cada lado da página atual */
siblingCount?: number;
/** Exibe o seletor "Escolher página" */
showPageSelect?: boolean;
/** Exibe o indicador "Página X de Y" */
showIndicator?: boolean;
/** Ícone do botão anterior — usa o Icon interno por padrão */
previousIcon?: React.ReactNode;
/** Ícone do botão próximo — usa o Icon interno por padrão */
nextIcon?: React.ReactNode;
/** Ícone de chevron do seletor — usa o Icon interno por padrão */
chevronIcon?: React.ReactNode;
/** Classe CSS adicional para o nav */
className?: string;
```

**Caminho:** `src/components/Pagination/`

---

### ProductSwitch

Seletor de produto do menu global. Mostra o produto Olist em uso e, ao ser acionado, abre o Product Launcher para trocar de produto ou conhecer os que ainda não foram ativados.

**Quando usar:**
- Topo do menu global do ecossistema, para mostrar o produto em uso e trocar de produto
- Quando o usuário precisa descobrir produtos Olist ainda não contratados sem sair do menu

**Quando NÃO usar:**
- Trocar de empresa, loja ou conta — usar o Context Switch
- Navegar dentro de um produto — usar ItensMenuGlobal ou Tabs
- Escolher uma opção em formulário — usar InputSelect ou Dropdown

**Combina com:** MenuGlobal, ItensMenuGlobal, Badge, Button

> **Nota:** O launcher (painel de 360px com hero, tiles e linhas) e suas partes são bases do Figma, implementadas como sub-componentes internos. Modo compacto (40px, só o ícone) abre o launcher à direita; o expandido (232x52) abre abaixo. O hero (produto em uso) não é clicável; o tile troca de produto; "Conhecer" abre a página do produto em nova aba e mantém o launcher aberto. Todos os tokens product-switch-* e product-launcher-* já existem em variables.css.

**Props:**
```typescript
/** Produto em uso. Aparece no gatilho e no destaque do launcher. */
produtoAtual: ProdutoId;
/** Produtos contratados (além do atual), exibidos como tiles clicáveis. */
produtosContratados?: ProdutoId[];
/** Produtos ainda não ativados, exibidos em linhas com o botão "Conhecer". */
produtosNaoAtivados?: ProdutoNaoAtivado[];
/** Chamado ao escolher um produto contratado. */
onSelecionarProduto?: (id: ProdutoId) => void;
/** `expandido` (232x52, ícone + texto) ou `compacto` (40px, só ícone). */
mode?: 'expandido' | 'compacto';
/** Exibe a legenda "Produtos Olist" acima do nome. Sem ela, o nome fica centralizado. */
mostrarLegenda?: boolean;
/** Estado de abertura (modo controlado). */
open?: boolean;
/** Abertura inicial (modo não controlado). */
defaultOpen?: boolean;
/** Chamado quando o launcher pede para abrir ou fechar. */
onOpenChange?: (open: boolean) => void;
```

**Variantes:**
```typescript
type ProdutoId = 'erp' | 'hub' | 'pdv' | 'conta' | 'envios' | 'ia' | 'ecom' | 'credito'
```

**Caminho:** `src/components/ProductSwitch/`

---

### ProdutosOlistIcons

Ícone de produto Olist (Conta Digital, Crédito, Ecommerce, Sistema ERP, Envios, Sistema PDV, Hub de Integração, Agentes de IA) para uso na sidebar de navegação.

**Quando usar:**
- Identificar visualmente um produto Olist na sidebar de navegação (Menu Global)
- Estado ativo/hover de um item de menu (state="active")

**Quando NÃO usar:**
- Ícone genérico de UI (ação, status, navegação) — usar Icon
- Logotipo da marca Olist — usar Logo

> **Nota:** cada produto tem composição própria de camadas SVG (1 a 3 imagens sobrepostas) — não é um set intercambiável como o Icon; novo produto exige mapear os assets certos por state × theme.

**Props:**
```typescript
product: ProdutoOlist;
/** Estado do ícone. 'active' exibe assets brilhantes + gradiente de fundo (dark). */
state?: 'default' | 'active';
/** Tema de cor. 'dark' é usado na sidebar (fundo escuro); 'light' em fundos claros. */
theme?: 'dark' | 'light';
/** Exibe os assets "active" (brilhantes) sem aplicar o gradiente de fundo. Usar no hover do menu. */
hovered?: boolean;
className?: string;
'aria-label'?: string;
```

**Caminho:** `src/components/ProdutosOlistIcons/`

---

### RadioButton

Seleção de uma única opção entre 2 e 5 opções visíveis e mutuamente exclusivas.

**Quando usar:**
- A pessoa escolhe exatamente uma opção e todas precisam estar visíveis
- Entre 2 e 5 opções

**Quando NÃO usar:**
- Múltiplas escolhas independentes — usar Checkbox
- Mais de 5 opções — usar InputSelect
- Ligar ou desligar algo — usar Toggle

**Combina com:** Checkbox, InputText

> **Nota:** Exportar também RadioGroup, que renderiza role="radiogroup" com legenda e faz as setas moverem a seleção; os inputs compartilham o mesmo name. O ponto interno e a borda de selecionado reaproveitam checkbox-shape-color-selected e checkbox-border-width-selected, porque o Figma usa esses tokens.

**Props:**
```typescript
/** Texto exibido ao lado do botão de opção. */
label?: string;
/** Altura da área clicável: small 32px, medium 36px, big 40px. A caixa continua com 16px. */
size?: RadioSize;
```

**Variantes:**
```typescript
type RadioSize = 'small' | 'medium' | 'big'
```

**Caminho:** `src/components/RadioButton/`

---

### Scrollbar

Contêiner de rolagem com barra estilizada nos tokens do DS, para áreas com conteúdo maior que o espaço disponível.

**Quando usar:**
- Região com altura ou largura limitada e conteúdo que rola (listas, painéis, tabelas)
- Rolagem vertical, horizontal ou nos dois eixos

**Quando NÃO usar:**
- Rolagem da página inteira — usar a barra nativa do navegador
- Paginação de muitos registros — usar Pagination

**Combina com:** List, Table, Drawer, Dropdown

> **Nota:** Wrapper sobre overflow nativo, sem biblioteca. Usa role="region", tabIndex=0 e aria-label para o teclado rolar a área. A estilização depende do suporte a ::-webkit-scrollbar e scrollbar-color; em navegadores sem suporte, a barra nativa continua funcional.

**Props:**
```typescript
/** Rótulo acessível da região rolável. Obrigatório: é o que o leitor de tela anuncia. */
'aria-label': string;
/** Eixo de rolagem. */
orientation?: ScrollbarOrientation;
/** Conteúdo que excede o espaço disponível. */
children?: React.ReactNode;
```

**Variantes:**
```typescript
type ScrollbarOrientation = 'vertical' | 'horizontal' | 'both'
```

**Caminho:** `src/components/Scrollbar/`

---

### SegmentedButton

Grupo de botões lado a lado para escolher uma opção entre poucas e mutuamente exclusivas, com efeito imediato.

**Quando usar:**
- Alternar a visão de um mesmo conteúdo: lista ou cards, mensal ou semanal
- Escolher entre 2 e 4 opções curtas que se aplicam na hora

**Quando NÃO usar:**
- Navegação entre páginas — usar Tabs
- Mais de 4 opções ou textos longos — usar InputSelect
- Escolha que precisa de confirmação — usar RadioButton com um botão de ação

**Combina com:** Icon, Tooltip, Card

> **Nota:** Renderiza role="radiogroup" com role="radio" e aria-checked nos segmentos; setas movem a seleção (roving tabindex) e Tab entra e sai do grupo. O segmento ativo não depende só da cor: tem fundo e texto destacados. label do grupo fica acima do controle com labelPosition="vertical". A cor do ícone herda a do texto por currentColor.

**Props:**
```typescript
/** Opções do grupo (de 2 a 4). */
options: SegmentedButtonOption[];
/** Valor selecionado (modo controlado). */
value?: string;
/** Valor inicial (modo não controlado). */
defaultValue?: string;
/** Callback disparado ao selecionar uma opção. */
onChange?: (value: string) => void;
/** Rótulo do grupo, também usado como nome acessível. */
label?: string;
/** Posição do rótulo: ao lado (horizontal) ou acima do controle (vertical). */
labelPosition?: 'horizontal' | 'vertical';
/** Slot ao lado do rótulo, normalmente um ícone de ajuda com Tooltip. */
tooltip?: React.ReactNode;
/** Desabilita todo o grupo. */
disabled?: boolean;
/** Nome do grupo, repassado como atributo data-name do radiogroup. */
name?: string;
```

**Caminho:** `src/components/SegmentedButton/`

---

### Stepper

Indica o progresso em um fluxo de várias etapas, mostrando a etapa atual, as concluídas e as seguintes. Pode ser horizontal ou vertical.

**Quando usar:**
- Cadastros e fluxos com 3 ou mais etapas sequenciais (wizards, checkout)
- Mostrar ao usuário em que ponto do fluxo ele está e quanto falta para concluir

**Quando NÃO usar:**
- Seções que o usuário alterna livremente — usar Tabs
- Conteúdo que se expande e recolhe — usar Accordion
- Progresso de carregamento ou de uma tarefa contínua — usar Progress Bar

**Combina com:** Button, Card

> **Nota:** A etapa atual recebe aria-current="step" e a lista é uma ol. Cada etapa precisa de texto (título), nunca só número ou cor; etapas concluídas trocam o número por ícone de check. O estado de cada etapa (complete/active/upcoming) é derivado do índice da etapa atual. Se for navegável, as etapas viram botões com rótulo, por exemplo "Ir para a etapa 2: Endereço". O ícone de check da etapa concluída usa currentColor com a cor de --stepper-counter-font-color-active/título; o Figma não define token de shape color para ele.

**Props:**
```typescript
/** Direção da lista de etapas. */
orientation?: 'horizontal' | 'vertical';
/** Etapas do fluxo, em ordem. */
steps: StepperStep[];
/** Índice (a partir de 0) da etapa atual. Antes dela: concluídas; depois: próximas. */
currentStep: number;
/** Quando informado, etapas concluídas viram botões e disparam o callback com o índice. */
onStepClick?: (index: number) => void;
```

**Variantes:**
```typescript
type StepStatus = 'complete' | 'active' | 'upcoming'
```

**Caminho:** `src/components/Stepper/`

---

### Table

Tabela de dados com cabeçalho, linhas e células, ordenação por coluna, seleção controlada e barra de ações em lote.

**Quando usar:**
- Listar registros comparáveis em colunas (pedidos, produtos, clientes)
- Ordenar e selecionar várias linhas para agir em lote

**Quando NÃO usar:**
- Poucos itens simples sem colunas — usar List
- Dados de resumo ou comparação visual — usar Chart ou KPI Strip
- Layout de formulário — usar os inputs diretamente

**Combina com:** Checkbox, Pagination, Button, Badge, InputSearch

> **Nota:** Primeira versão cobre table, row, cell e head, com ordenação, seleção controlada, barra de ações em lote e tamanhos de linha 32/36/40 (small, medium, big). Ficam de fora toolbar, status pill, gerenciador de colunas e estado de carregamento. Usa <table> semântico, aria-sort no cabeçalho e aria-selected na linha.

**Props:**
```typescript
/** Altura das linhas: small 32px, medium 36px, big 40px */
size?: TableSize;
/** Exibe a coluna de checkbox para selecionar linhas */
selectable?: boolean;
/** Ids das linhas selecionadas (componente controlado) */
selectedIds?: string[];
/** Chamado com a nova lista de ids selecionados */
onSelectionChange?: (selectedIds: string[]) => void;
/** Ids de todas as linhas visíveis — usados pelo "selecionar todos" */
rowIds?: string[];
/** Conteúdo da barra de ações em lote (ex.: Buttons). Aparece com linhas selecionadas */
bulkActions?: React.ReactNode;
/** Classe CSS adicional para o elemento table */
className?: string;
```

**Variantes:**
```typescript
type TableSize = 'small' | 'medium' | 'big'
type TableSortDirection = 'asc' | 'desc' | 'none'
```

**Caminho:** `src/components/Table/`

---

### Tabs

Abas em linha para alternar entre visões irmãs de um mesmo contexto na mesma página. A aba ativa se destaca com cor e sublinhado.

**Quando usar:**
- Dividir uma página em seções irmãs entre as quais o usuário alterna com frequência
- Apresentar visões de um mesmo registro, como dados, histórico e anexos

**Quando NÃO usar:**
- Filtros que afetam uma listagem — usar Segmented Button ou Chip
- Passos sequenciais de um fluxo — usar Stepper
- Navegação global do produto — usar Menu
- Mais de 5 abas — usar Select ou reorganizar a página

**Combina com:** Badge, Card, List

> **Nota:** Recomendado de 2 a 5 abas. Cada aba pode exibir um Badge de notificação com contagem. A linha base abaixo das abas usa tabs-border-*-enabled; a aba selecionada sobrepõe um sublinhado de 2px. Diferente do Segmented Button, que filtra dados, Tabs troca o conteúdo exibido (tabpanel).

**Props:**
```typescript
/** Abas exibidas (recomendado de 2 a 5). */
items: TabsItem[];
/** Id da aba ativa (modo controlado). */
value?: string;
/** Id da aba inicial (modo não controlado). Padrão: primeira aba habilitada. */
defaultValue?: string;
/** Callback disparado ao ativar uma aba. */
onChange?: (id: string) => void;
/** Como as abas são ativadas pelas setas: automático (ao focar) ou manual (Enter ou Space). */
activationMode?: 'automatic' | 'manual';
/** Nome acessível da lista de abas. */
'aria-label'?: string;
```

**Caminho:** `src/components/Tabs/`

---

### Toast

Mensagem temporária que confirma o resultado de uma ação sem interromper o trabalho, como salvar, enviar ou falhar. Some sozinha ou pode ser fechada.

**Quando usar:**
- Confirmar que uma ação foi concluída ("Pedido salvo")
- Avisar de falhas que não bloqueiam o fluxo
- Indicar que uma ação está em andamento (intent loading) e depois substituí-la pelo resultado
- Oferecer uma ação rápida junto ao feedback, como Desfazer ou Ver detalhes

**Quando NÃO usar:**
- Erro de campo de formulário — usar o texto de apoio do campo
- Decisão ou confirmação que exige resposta — usar Alert Dialog
- Aviso persistente da tela — usar Alert Bar
- Evento da central de notificações, com histórico e estado de leitura — usar NotificationCard

**Combina com:** Button, ButtonIcon, Icon, NotificationCard

> **Nota:** Não é persistente: tempo mínimo de leitura de 5s, com auto-dismiss pausado no hover e no foco; loading nunca fecha sozinho. role="status" nas intenções neutral/informative/success/warning/loading e role="alert" em error. A cor da borda e do ícone reaproveita --toast-font-color-* de cada intenção via currentColor (o Figma não tem token de shape color para o Toast).

**Props:**
```typescript
/** Intenção da mensagem. Define cores, ícone padrão e o papel ARIA. */
intent?: ToastIntent;
/** Texto principal. Obrigatório. */
title: React.ReactNode;
/** Texto de apoio, abaixo do título. */
description?: React.ReactNode;
/** Substitui o ícone padrão da intenção. */
icon?: React.ReactNode;
/** Ação rápida: `{ label, onClick
```

**Variantes:**
```typescript
type ToastIntent = 'neutral' | 'informative' | 'success' | 'warning' | 'error' | 'loading'
```

**Caminho:** `src/components/Toast/`

---

### Toggle

Liga ou desliga uma configuração, com efeito imediato.

**Quando usar:**
- Ativar ou desativar uma opção que se aplica na hora, sem botão de salvar
- Preferências e configurações de estado binário (notificações, modo, recurso)

**Quando NÃO usar:**
- A escolha só vale depois de enviar um formulário — usar Checkbox
- Seleção entre mais de duas opções — usar RadioButton ou InputSelect
- Disparar uma ação — usar Button

**Combina com:** List, Card

> **Nota:** Renderiza um input type=checkbox com role="switch" e aria-checked; Space e Enter alternam. Precisa de nome acessível: passe label ou aria-label. O Figma não define estado desabilitado e selecionado ao mesmo tempo; nesse caso o componente mantém o azul esmaecido com os tokens de disabled.

**Props:**
```typescript
/** Texto exibido ao lado do controle. Sem label, passe `aria-label` para o nome acessível. */
label?: string;
```

**Caminho:** `src/components/Toggle/`

---

### Tooltip

Dica curta que aparece ao passar o mouse ou focar um elemento, explicando um ícone ou termo. A seta aponta para o elemento de origem.

**Quando usar:**
- Explicar um ícone sem rótulo ou um termo técnico
- Mostrar o nome completo de um texto truncado

**Quando NÃO usar:**
- Informação essencial ou longa — mostrar na tela
- Conteúdo interativo ou formatado — usar um popover
- Mensagem de erro de campo — usar o texto de apoio do campo

**Combina com:** ButtonIcon, InputText, Icon, SegmentedButton

> **Nota:** placement define de que lado do gatilho o balão aparece (top, bottom, left ou right); a seta fica no lado voltado para o gatilho. Aparece no hover e no foco por teclado e fecha com Escape. O balão tem role="tooltip" e o gatilho recebe aria-describedby (id estável por useId). Em touch não depende só de hover. Os tooltips locais do InputText e do MenuGlobal continuam como estão e serão unificados depois.

**Props:**
```typescript
/** Texto curto exibido no balão. Não use conteúdo interativo. */
content: React.ReactNode;
/** Gatilho. Se for um elemento React, recebe `aria-describedby` diretamente. */
children: React.ReactNode;
/** Lado do gatilho em que o balão aparece. A seta fica na borda voltada ao gatilho. */
placement?: TooltipPlacement;
/** Visibilidade controlada. */
open?: boolean;
/** Visibilidade inicial (modo não controlado). */
defaultOpen?: boolean;
/** Chamado quando o balão pede para abrir ou fechar. */
onOpenChange?: (open: boolean) => void;
/** Id do balão. Padrão: gerado por `useId`. */
id?: string;
/** Atraso (ms) para abrir no hover/foco. */
delay?: number;
```

**Variantes:**
```typescript
type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right'
```

**Caminho:** `src/components/Tooltip/`

---

## Organismos Disponíveis (4)

Organismos compõem átomos do DS e ficam em `src/organisms/` (Storybook: `Organisms/`).

### ContentCard

Superfície que agrupa título, descrição, mídia, corpo e rodapé de um conteúdo, em layout vertical ou horizontal.

**Quando usar:**
- Agrupar informações relacionadas de um item ou de uma seção
- Listar itens com mídia, título e descrição em grade
- Oferecer um cartão clicável ou selecionável (estados hover, focused, selected)

**Quando NÃO usar:**
- Card dentro de card — use divisores ou espaçamento
- Só um valor ou métrica — use KPI Strip
- Linha de uma tabela — use Table
- Gráfico com período e legenda — use Chart Card

**Combina com:** Button, ButtonIcon, Badge, RadioButton, Checkbox

> **Nota:** A mídia horizontal tem 96px fixos. Os slots (media, action, children, footer) aceitam ReactNode. O padding é a prop `padding` (none | compact | default | comfortable), mapeada nos tokens `content-card-spacing-padding-*`; no Figma é override de instância, não variante. Clicável vira um único elemento interativo (role button); selecionável usa role radio/checkbox com aria-checked; desabilitado usa aria-disabled e sai da ordem de foco.

**Props:**
```typescript
/** Superfície do card: container (`padrao`), system (`sutil`) ou degradê suave (`destaque`). */
surface?: ContentCardSurface;
/** Posição da mídia: no topo (`vertical`) ou nas laterais (`horizontal`, `horizontal-invertido`). */
layout?: ContentCardLayout;
/** Espaçamento interno do conteúdo. `none` leva o conteúdo até a borda. */
padding?: ContentCardPadding;
/** Título do cabeçalho. */
title?: React.ReactNode;
/** Nível do título para manter a hierarquia da página. */
titleAs?: 'h2' | 'h3' | 'h4';
/** Descrição de apoio abaixo do título. */
description?: React.ReactNode;
/** Mídia (imagem ou ilustração). Na horizontal tem largura fixa de 96px. */
media?: React.ReactNode;
/** Ação do cabeçalho, como um ButtonIcon ou Link. */
action?: React.ReactNode;
/** Rodapé, geralmente com botões small. */
footer?: React.ReactNode;
/** Mostra um divisor acima do rodapé. */
showDivider?: boolean;
/** Marca o card como escolhido (borda de 2px). */
selected?: boolean;
/** Torna o card selecionável: `radio` ou `checkbox`. Usa `selected` como valor. */
selectable?: 'radio' | 'checkbox';
/** Desabilita o card: atenua o conteúdo, remove a sombra e tira o foco. */
disabled?: boolean;
/** Corpo do card (slot). */
children?: React.ReactNode;
```

**Variantes:**
```typescript
type ContentCardSurface = 'padrao' | 'sutil' | 'destaque'
type ContentCardLayout = 'vertical' | 'horizontal' | 'horizontal-invertido'
type ContentCardPadding = 'none' | 'compact' | 'default' | 'comfortable'
```

**Caminho:** `src/organisms/ContentCard/`

---

### EmptyState

Bloco centralizado que explica por que uma área está vazia ou indisponível e indica o próximo passo, por tipo de situação.

**Quando usar:**
- Lista, tabela ou seção sem registros (vazio, primeiro uso)
- Busca ou filtro sem resultado
- Erro de carregamento ou falta de permissão que impede ver o conteúdo
- Conclusão com sucesso quando não sobra nada a fazer (educativo / sucesso)

**Quando NÃO usar:**
- Carregamento em andamento — use skeleton ou indicador de carregamento
- Aviso sobre uma página que tem conteúdo — use NoticeBar
- Mais de uma ação principal — mantenha só uma ação primária

**Combina com:** Button, Illustration, Icon

> **Nota:** O tipo define o layout e o ícone padrão, mas título e descrição são sempre props. `primeiro-uso` é alinhado à esquerda, com `media` e `eyebrow`; `educativo` recebe os cards de apoio em `children`. No máximo uma ação primária, com uma secundária opcional.

**Props:**
```typescript
/** Situação representada. Define o layout e o ícone padrão. */
tipo?: EmptyStateTipo;
/** Título do estado. */
title: string;
/** Texto de apoio abaixo do título. */
description?: string;
/** Nível do título (`h2`, `h3` ou `h4`) para manter a hierarquia da página. */
titleAs?: 'h2' | 'h3' | 'h4';
/** Ícone do estado. Quando omitido, usa o ícone padrão do tipo. Use `currentColor` nos SVGs. */
icon?: React.ReactNode;
/** Mídia do tipo `primeiro-uso` (imagem ou ilustração). */
media?: React.ReactNode;
/** Texto curto acima do título, só no tipo `primeiro-uso`. */
eyebrow?: string;
/** Ações do estado: no máximo uma primária e uma secundária (Button size small). */
actions?: React.ReactNode;
/** Cards de apoio do tipo `educativo`. */
children?: React.ReactNode;
```

**Caminho:** `src/organisms/EmptyState/`

---

### FloatingActionBar

Barra flutuante, acima do rodapé da página, que reúne as ações de um contexto ativo: ações em massa sobre itens selecionados ou salvar/descartar alterações pendentes.

**Quando usar:**
- Há um ou mais itens marcados em uma lista e o usuário precisa agir sobre eles (modo seleção)
- O usuário fez a primeira edição em um formulário e há alterações não salvas (modo alterações)

**Quando NÃO usar:**
- Ações fixas da página que valem sem seleção ou edição — use o Page Header ou o rodapé do formulário
- Confirmação que bloqueia o fluxo — use AlertDialog
- Avisos e mensagens de resultado — use NoticeBar ou Toast
- Navegação Voltar/Avançar de um Wizard — o modo wizard ainda não existe no DS

**Combina com:** Button, ButtonIcon, Table, List, Checkbox

> **Nota:** Fica centralizada, sobre o conteúdo e sem empurrar o layout; deve ser renderizada só enquanto houver seleção ou alteração pendente. O componente não se posiciona: a posição (rodapé) vem do consumidor. Máximo de uma barra por tela. Usa role="region" com aria-label; o contador é anunciado com aria-live="polite". O modo wizard está planejado e fica fora desta versão.

**Props:**
```typescript
/** Contexto da barra: ações sobre itens selecionados ou alterações pendentes. */
mode?: FloatingActionBarMode;
/** Rótulo acessível da região. */
'aria-label'?: string;
/** Modo `selecao`: quantidade de itens marcados. */
selectedCount?: number;
/** Modo `selecao`: ações em massa (Buttons size small). */
actions?: React.ReactNode;
/** Modo `selecao`: ações extras, como um ButtonIcon com menu. */
moreActions?: React.ReactNode;
/** Modo `selecao`: quando informado, exibe o botão de limpar a seleção. */
onClear?: () => void;
/** Modo `selecao`: rótulo acessível do botão de limpar. */
clearLabel?: string;
/** Modo `alteracoes`: texto do aviso. */
message?: string;
/** Modo `alteracoes`: chamado ao descartar. */
onDiscard?: () => void;
/** Modo `alteracoes`: chamado ao salvar. */
onSave?: () => void;
/** Modo `alteracoes`: rótulo do botão de descartar. */
discardLabel?: string;
/** Modo `alteracoes`: rótulo do botão de salvar. */
saveLabel?: string;
```

**Variantes:**
```typescript
type FloatingActionBarMode = 'selecao' | 'alteracoes'
```

**Caminho:** `src/organisms/FloatingActionBar/`

---

### NoticeBar

Faixa de aviso de largura total que comunica um estado da página ou do fluxo (informação, sucesso, atenção, erro) com ação opcional e opção de dispensar.

**Quando usar:**
- Avisar algo que vale para a página inteira ou para uma seção (manutenção, pendência, limite de plano)
- Comunicar o resultado de uma ação que precisa continuar visível até ser lida
- Oferecer uma ação direta ligada ao aviso (link ou botão)

**Quando NÃO usar:**
- Feedback transitório de uma ação pontual — use Toast
- Confirmação que bloqueia o fluxo — use AlertDialog
- Erro de um campo — use a mensagem do próprio campo
- Mais de um aviso no mesmo slot — consolide em um só

**Combina com:** AlertBar, Button, Link

> **Nota:** Compõe o AlertBar e acrescenta o slot de ação e o dismiss. No Figma, `action` (none/link/button) e `dismiss` (on/off) são variantes; no código, a ação é o slot `action` (passe Button ou Link do DS) e o X aparece quando `onDismiss` é informado. Máximo de uma Notice Bar por slot.

**Props:**
```typescript
/** Intenção do aviso. Define cores e o papel ARIA (`alert` em error, `status` nas demais). */
intent?: NoticeBarIntent;
/** Texto do aviso, em uma única linha. */
message: React.ReactNode;
/** Ícone opcional. Use `currentColor` nos SVGs para herdar a cor da intenção. */
icon?: React.ReactNode;
/** Ação opcional: passe um `Link` ou um `Button` (size small) do DS. */
action?: React.ReactNode;
/** Quando informado, exibe o botão de dispensar e chama esta função ao clicar. */
onDismiss?: () => void;
/** Rótulo acessível do botão de dispensar. */
dismissLabel?: string;
```

**Caminho:** `src/organisms/NoticeBar/`

---

