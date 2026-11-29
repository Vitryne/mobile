import { useCallback, useEffect, useRef, useState } from "react";

// Tempo mínimo do indicador na tela, para a animação não piscar
const MIN_VISIBLE_MS = 600;

function wait(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

/**
 * Pull-to-refresh: liga `refreshing`, aguarda o reload e desliga.
 * Erros ficam com o hook de dados; aqui só controlamos o indicador.
 */
export function useRefresh(reload: () => Promise<unknown>) {
  const [refreshing, setRefreshing] = useState(false);

  const isRefreshingRef = useRef(false);
  const reloadRef = useRef(reload);

  useEffect(() => {
    reloadRef.current = reload;
  }, [reload]);

  const onRefresh = useCallback(async () => {
    if (isRefreshingRef.current) return;

    isRefreshingRef.current = true;
    setRefreshing(true);
    const startedAt = Date.now();

    try {
      await reloadRef.current();
    } catch {
      // O hook de dados já trata e exibe o erro
    } finally {
      const elapsed = Date.now() - startedAt;

      if (elapsed < MIN_VISIBLE_MS) await wait(MIN_VISIBLE_MS - elapsed);

      isRefreshingRef.current = false;
      setRefreshing(false);
    }
  }, []);

  return { refreshing, onRefresh };
}
