import { useState } from 'react';
import { Button } from './ds/components/Button';
import { NoticeBar } from './ds/organisms/NoticeBar';
import { EmptyState } from './ds/organisms/EmptyState';

// Exemplo: troque pelo fluxo do protótipo. Baixe os componentes antes com
//   node <skill>/scripts/fetch-ds.mjs src/ds Button NoticeBar EmptyState
export const App = () => {
  const [aviso, setAviso] = useState(true);

  return (
    <main style={{ padding: 'var(--shape-spacing-x3-24px)', display: 'grid', gap: 'var(--shape-spacing-x2-16px)' }}>
      {aviso && <NoticeBar intent="informative" message="Protótipo com componentes reais do Olist DS." onDismiss={() => setAviso(false)} />}
      <EmptyState
        title="Você ainda não tem registros"
        description="Quando você criar ou importar registros, eles aparecem aqui."
        actions={<Button size="small" label="Criar registro" />}
      />
    </main>
  );
};
