import { getStores } from "@/Customer/Api/stores";
import type { Store } from "@/Customer/Types/store";
import { ApiError } from "@/Shared/Api/apiConfig";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useEffect, useRef, useState } from "react";

const PAGE_SIZE = 10;

function getStoresErrorMessage(error: unknown) {
  if (error instanceof ApiError) {
    if (error.status === 408) {
      return "O servidor demorou para responder. Tente novamente.";
    }
    if (error.status === 0) return "Sem conexão com o servidor.";
  }

  return "Não foi possível carregar as lojas.";
}

export function useStores() {
  const [stores, setStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Controle de paginação fora do estado para não disparar renders
  const isFetchingRef = useRef(false);
  const pageRef = useRef(0);
  const totalPagesRef = useRef(0);
  const storesCountRef = useRef(0);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;

    return () => {
      isMountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    storesCountRef.current = stores.length;
  }, [stores]);

  const loadPage = useCallback(async (page: number) => {
    // Impede duas buscas ao mesmo tempo
    if (isFetchingRef.current) return;

    isFetchingRef.current = true;
    const isFirstPage = page === 0;

    if (isFirstPage) {
      setLoading(true);
      setError(null);
    }

    try {
      const result = await getStores(page, PAGE_SIZE);

      if (!isMountedRef.current) return;

      pageRef.current = result.page;
      totalPagesRef.current = result.totalPages;

      setStores((previous) => {
        const base = isFirstPage ? [] : previous;
        const knownIds = new Set(base.map((store) => store.id));

        return [
          ...base,
          ...result.items.filter((store) => !knownIds.has(store.id)),
        ];
      });
    } catch (loadError) {
      // Falha na próxima página mantém a lista; nova rolagem tenta de novo
      if (isMountedRef.current && isFirstPage) {
        setError(getStoresErrorMessage(loadError));
      }
    } finally {
      isFetchingRef.current = false;

      if (isMountedRef.current && isFirstPage) setLoading(false);
    }
  }, []);

  // Ao ganhar foco, só busca de novo se a lista estiver vazia
  useFocusEffect(
    useCallback(() => {
      if (storesCountRef.current === 0) loadPage(0);
    }, [loadPage]),
  );

  function reload() {
    loadPage(0);
  }

  // Volta para a página 0 e substitui as lojas, sem ligar o carregamento
  async function refresh() {
    if (isFetchingRef.current) return;

    isFetchingRef.current = true;

    try {
      const result = await getStores(0, PAGE_SIZE);

      if (!isMountedRef.current) return;

      pageRef.current = result.page;
      totalPagesRef.current = result.totalPages;
      setStores(result.items);
      setError(null);
    } catch (refreshError) {
      if (isMountedRef.current && stores.length === 0) {
        setError(getStoresErrorMessage(refreshError));
      }
    } finally {
      isFetchingRef.current = false;
    }
  }

  function loadMore() {
    if (pageRef.current + 1 < totalPagesRef.current) {
      loadPage(pageRef.current + 1);
    }
  }

  return {
    stores,
    loading,
    error,
    reload,
    refresh,
    loadMore,
  };
}
