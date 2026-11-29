import { getStoreProducts } from "@/Customer/Api/product";
import type { Product } from "@/Customer/Types/product";
import { ApiError } from "@/Shared/Api/apiConfig";
import { useEffect, useMemo, useState } from "react";

function getStoreProductsErrorMessage(error: unknown) {
  if (error instanceof ApiError) {
    if (error.status === 408) {
      return "O servidor demorou para responder. Tente novamente.";
    }
    if (error.status === 0) return "Sem conexão com o servidor.";
  }

  return "Não foi possível carregar os produtos da loja.";
}

export function useStoreProducts(storeId: number) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  // null = "Todos"
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;

    async function loadProducts() {
      setLoading(true);
      setError(null);

      try {
        const data = await getStoreProducts(storeId);

        if (isActive) setProducts(data);
      } catch (loadError) {
        if (isActive) setError(getStoreProductsErrorMessage(loadError));
      } finally {
        if (isActive) setLoading(false);
      }
    }

    loadProducts();

    return () => {
      isActive = false;
    };
  }, [storeId, reloadKey]);

  const categories = useMemo(
    () =>
      Array.from(
        new Set(products.map((product) => product.type).filter(Boolean)),
      ).sort((a, b) => a.localeCompare(b, "pt-BR")),
    [products],
  );

  // Categoria que deixou de existir após recarregar volta para "Todos"
  const activeCategory =
    selectedCategory && categories.includes(selectedCategory)
      ? selectedCategory
      : null;

  const filteredProducts = useMemo(
    () =>
      activeCategory
        ? products.filter((product) => product.type === activeCategory)
        : products,
    [products, activeCategory],
  );

  function reload() {
    setReloadKey((previous) => previous + 1);
  }

  // Atualiza sem ligar o carregamento; com produtos na tela, um erro não os substitui
  async function refresh() {
    try {
      const data = await getStoreProducts(storeId);

      setProducts(data);
      setError(null);
    } catch (refreshError) {
      if (products.length === 0) {
        setError(getStoreProductsErrorMessage(refreshError));
      }
    }
  }

  return {
    products,
    categories,
    selectedCategory: activeCategory,
    selectCategory: setSelectedCategory,
    filteredProducts,
    loading,
    error,
    reload,
    refresh,
  };
}
