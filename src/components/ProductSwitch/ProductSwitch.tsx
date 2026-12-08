import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import styles from './ProductSwitch.module.css';
import { ProdutosOlistIcons } from '../ProdutosOlistIcons';
import type { ProdutoOlist } from '../ProdutosOlistIcons';
import { Badge } from '../Badge';
import { Button } from '../Button';
import { Icon } from '../Icon';

export type ProdutoId = 'erp' | 'hub' | 'pdv' | 'conta' | 'envios' | 'ia' | 'ecom' | 'credito';

export interface ProdutoNaoAtivado {
  id: ProdutoId;
  /** Página do produto, aberta em nova aba pelo botão "Conhecer". */
  href: string;
}

export interface ProductSwitchProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children' | 'onSelect'> {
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
}

/* Nomes dos produtos em português (mapa interno). */
const NOMES: Record<ProdutoId, string> = {
  erp: 'ERP',
  hub: 'Hub',
  pdv: 'PDV',
  conta: 'Conta Digital',
  envios: 'Envios',
  ia: 'Lis',
  ecom: 'Ecommerce',
  credito: 'Crédito',
};

/* Ponte entre o id do ProductSwitch e o nome usado pelo ProdutosOlistIcons. */
const ICONES: Record<ProdutoId, ProdutoOlist> = {
  erp: 'Sistema ERP',
  hub: 'Hub de Integração',
  pdv: 'Sistema PDV',
  conta: 'Conta Digital',
  envios: 'Envios',
  ia: 'Agentes de IA',
  ecom: 'Ecommerce',
  credito: 'Crédito',
};

const ATRIBUTO_NAVEGAVEL = 'data-product-switch-nav';

/* ── Sub-componentes internos ─────────────────────────────────────────────── */

interface ProductIconProps {
  id: ProdutoId;
  theme: 'dark' | 'light';
  className: string;
}

const ProductIcon = ({ id, theme, className }: ProductIconProps) => (
  <span className={className} aria-hidden="true">
    <ProdutosOlistIcons product={ICONES[id]} theme={theme} state="default" aria-label="" />
  </span>
);

interface HeroProps {
  id: ProdutoId;
}

const Hero = ({ id }: HeroProps) => (
  <div className={styles.hero} data-product={id} aria-current="true">
    <ProductIcon id={id} theme="light" className={styles.heroIconBox} />
    <span className={styles.heroName}>{NOMES[id]}</span>
    <Badge type="tag" intent="brand" icon={<Icon name="check" size={16} color="currentColor" />}>
      Em uso
    </Badge>
  </div>
);

interface TileProps {
  id: ProdutoId;
  onSelect: (id: ProdutoId) => void;
}

const Tile = ({ id, onSelect }: TileProps) => (
  <button
    type="button"
    className={styles.tile}
    data-product={id}
    {...{ [ATRIBUTO_NAVEGAVEL]: '' }}
    onClick={() => onSelect(id)}
  >
    <ProductIcon id={id} theme="light" className={styles.tileIconBox} />
    <span className={styles.tileName}>{NOMES[id]}</span>
  </button>
);

interface RowProps {
  id: ProdutoId;
  href: string;
}

const Row = ({ id, href }: RowProps) => {
  const abrir = () => {
    window.open(href, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className={styles.row} data-product={id}>
      <ProductIcon id={id} theme="light" className={styles.rowIconBox} />
      <span className={styles.rowName}>{NOMES[id]}</span>
      <Button
        variant="secondary"
        size="small"
        label="Conhecer"
        aria-label={`Conhecer ${NOMES[id]} (abre em nova aba)`}
        {...{ [ATRIBUTO_NAVEGAVEL]: '' }}
        onClick={abrir}
      />
    </div>
  );
};

interface LauncherProps {
  panelId: string;
  produtoAtual: ProdutoId;
  tiles: ProdutoId[];
  naoAtivados: ProdutoNaoAtivado[];
  onSelect: (id: ProdutoId) => void;
  position: 'below' | 'right';
  panelRef: React.RefObject<HTMLDivElement | null>;
  onKeyDown: (event: React.KeyboardEvent<HTMLDivElement>) => void;
}

const Launcher = ({
  panelId,
  produtoAtual,
  tiles,
  naoAtivados,
  onSelect,
  position,
  panelRef,
  onKeyDown,
}: LauncherProps) => (
  <div
    ref={panelRef}
    id={panelId}
    role="dialog"
    aria-label="Produtos Olist"
    className={[styles.launcher, position === 'right' ? styles.launcherRight : styles.launcherBelow].join(' ')}
    onKeyDown={onKeyDown}
  >
    <Hero id={produtoAtual} />
    {tiles.length > 0 && (
      <section className={styles.group}>
        <h2 className={styles.groupLabel}>Seus produtos</h2>
        <div className={styles.grid}>
          {tiles.map((id) => (
            <Tile key={id} id={id} onSelect={onSelect} />
          ))}
        </div>
      </section>
    )}
    {naoAtivados.length > 0 && (
      <section className={styles.group}>
        <h2 className={styles.groupLabel}>Conheça outros produtos</h2>
        <div className={styles.rows}>
          {naoAtivados.map(({ id, href }) => (
            <Row key={id} id={id} href={href} />
          ))}
        </div>
      </section>
    )}
  </div>
);

/* ── Componente principal ─────────────────────────────────────────────────── */

export const ProductSwitch = ({
  produtoAtual,
  produtosContratados = [],
  produtosNaoAtivados = [],
  onSelecionarProduto,
  mode = 'expandido',
  mostrarLegenda = true,
  open,
  defaultOpen = false,
  onOpenChange,
  className,
  ...rest
}: ProductSwitchProps) => {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isControlled = open !== undefined;
  const isOpen = isControlled ? open : internalOpen;

  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(isOpen);
  const restoreFocusRef = useRef(false);
  const panelId = useId();

  const compacto = mode === 'compacto';
  const nomeAtual = NOMES[produtoAtual];
  const tiles = produtosContratados.filter((id) => id !== produtoAtual);
  const naoAtivados = produtosNaoAtivados.filter((p) => p.id !== produtoAtual);

  const setOpen = useCallback(
    (next: boolean) => {
      if (!isControlled) setInternalOpen(next);
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange],
  );

  const getNavItems = (): HTMLElement[] =>
    panelRef.current
      ? Array.from(panelRef.current.querySelectorAll<HTMLElement>(`[${ATRIBUTO_NAVEGAVEL}]`))
      : [];

  /* Foco: ao abrir vai para o primeiro item; ao fechar por ação interna volta ao gatilho. */
  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      getNavItems()[0]?.focus();
    }
    if (!isOpen && wasOpenRef.current && restoreFocusRef.current) {
      triggerRef.current?.focus();
    }
    if (!isOpen) restoreFocusRef.current = false;
    wasOpenRef.current = isOpen;
  }, [isOpen]);

  /* Abertura inicial (defaultOpen / open=true no mount) também foca o primeiro item. */
  useEffect(() => {
    if (isOpen) getNavItems()[0]?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Click-outside fecha o launcher (sem roubar o foco do alvo do clique). */
  useEffect(() => {
    if (!isOpen) return;
    const handler = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [isOpen, setOpen]);

  const fechar = () => {
    restoreFocusRef.current = true;
    setOpen(false);
  };

  const alternar = () => {
    if (isOpen) fechar();
    else setOpen(true);
  };

  const selecionar = (id: ProdutoId) => {
    onSelecionarProduto?.(id);
    fechar();
  };

  const handlePanelKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      fechar();
      return;
    }
    const keys = ['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'Home', 'End'];
    if (!keys.includes(event.key)) return;
    const items = getNavItems();
    if (items.length === 0) return;
    event.preventDefault();
    const current = items.indexOf(document.activeElement as HTMLElement);
    let next: number;
    if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = items.length - 1;
    else if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (current + 1) % items.length;
    else next = (current - 1 + items.length) % items.length;
    items[next].focus();
  };

  return (
    <div
      ref={wrapperRef}
      className={[styles.wrapper, className].filter(Boolean).join(' ')}
      data-mode={mode}
      {...rest}
    >
      <button
        ref={triggerRef}
        type="button"
        className={[styles.trigger, compacto ? styles.triggerCompact : styles.triggerExpanded].join(' ')}
        data-product={produtoAtual}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={isOpen ? panelId : undefined}
        aria-label={`Produtos Olist, ${nomeAtual}`}
        onClick={alternar}
      >
        <ProductIcon id={produtoAtual} theme="dark" className={styles.triggerIconBox} />
        {!compacto && (
          <span className={styles.triggerContent} aria-hidden="true">
            {mostrarLegenda && <span className={styles.triggerLegend}>Produtos Olist</span>}
            <span className={styles.triggerName}>{nomeAtual}</span>
          </span>
        )}
      </button>
      {isOpen && (
        <Launcher
          panelId={panelId}
          produtoAtual={produtoAtual}
          tiles={tiles}
          naoAtivados={naoAtivados}
          onSelect={selecionar}
          position={compacto ? 'right' : 'below'}
          panelRef={panelRef}
          onKeyDown={handlePanelKeyDown}
        />
      )}
    </div>
  );
};
