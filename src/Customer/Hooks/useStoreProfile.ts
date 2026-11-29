import { getStoreById } from "@/Customer/Api/stores";
import type { Store } from "@/Customer/Types/store";
import type { OpeningHoursRow } from "@/Customer/Types/storeProfile";
import { ApiError } from "@/Shared/Api/apiConfig";
import { getInitials } from "@/Shared/Utils/getInitials";
import { useEffect, useState } from "react";

const WEEK_DAYS = [
  { key: "MONDAY", label: "Segunda" },
  { key: "TUESDAY", label: "Terça" },
  { key: "WEDNESDAY", label: "Quarta" },
  { key: "THURSDAY", label: "Quinta" },
  { key: "FRIDAY", label: "Sexta" },
  { key: "SATURDAY", label: "Sábado" },
  { key: "SUNDAY", label: "Domingo" },
];

function getStoreErrorMessage(error: unknown) {
  if (error instanceof ApiError) {
    if (error.status === 408) {
      return "O servidor demorou para responder. Tente novamente.";
    }
    if (error.status === 0) return "Sem conexão com o servidor.";
  }

  return "Não foi possível carregar a loja.";
}

// "08:00:00" ou "08:00" -> "08:00"
function formatTime(time: string) {
  return time.slice(0, 5);
}

function buildOpeningHours(store: Store): OpeningHoursRow[] {
  return WEEK_DAYS.map(({ key, label }) => {
    const periods = store.openingPeriods
      .filter((period) => period.dayOfWeek === key)
      .sort((a, b) => a.opensAt.localeCompare(b.opensAt))
      .map(
        (period) =>
          `${formatTime(period.opensAt)} – ${formatTime(period.closesAt)}`,
      );

    return {
      day: label,
      hours: periods.length > 0 ? periods.join(", ") : "Fechado",
    };
  });
}

function formatKm(value: number) {
  return value.toLocaleString("pt-BR", { maximumFractionDigits: 2 });
}

/**
 * Dados completos de uma loja. Com a loja inicial (vinda da lista),
 * abre sem nova busca; sem storeId, fica aguardando.
 */
export function useStoreProfile(
  storeId: number | null | undefined,
  initialStore?: Store,
) {
  const hasInitialStore =
    initialStore !== undefined && initialStore.id === storeId;

  // Resultado e erro guardam o id a que pertencem, para ignorar dados de outra loja
  const [result, setResult] = useState<{
    id: number;
    store: Store | null;
  } | null>(
    hasInitialStore ? { id: initialStore.id, store: initialStore } : null,
  );
  const [failure, setFailure] = useState<{
    id: number;
    message: string;
  } | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (storeId == null) return;
    if (reloadKey === 0 && hasInitialStore) return;

    const id = storeId;
    let isActive = true;

    async function loadStore() {
      setFailure(null);

      try {
        const data = await getStoreById(id);

        if (isActive) setResult({ id, store: data });
      } catch (loadError) {
        if (isActive) {
          setFailure({ id, message: getStoreErrorMessage(loadError) });
        }
      }
    }

    loadStore();

    return () => {
      isActive = false;
    };
  }, [storeId, reloadKey, hasInitialStore]);

  function reload() {
    setFailure(null);
    setReloadKey((previous) => previous + 1);
  }

  const isResolved = storeId != null && result?.id === storeId;
  const store = isResolved ? result.store : null;
  const error = failure && failure.id === storeId ? failure.message : null;
  const isLoading = storeId != null && !isResolved && !error;

  // Busca a loja de novo ignorando o cache; com a loja na tela, um erro não a substitui
  async function refresh() {
    if (storeId == null) return;

    const id = storeId;

    try {
      const data = await getStoreById(id, { force: true });

      setResult({ id, store: data });
      setFailure(null);
    } catch (refreshError) {
      if (!store) {
        setFailure({ id, message: getStoreErrorMessage(refreshError) });
      }
    }
  }

  const details = store
    ? [
        store.mainCategory,
        store.preparationTimeMinutes !== null
          ? `${store.preparationTimeMinutes} min`
          : null,
      ]
        .filter(Boolean)
        .join(" · ")
    : "";

  return {
    store,
    loading: isLoading,
    error,
    notFound: isResolved && !store,
    reload,
    refresh,
    initials: store ? getInitials(store.name) : "",
    details,
    deliveryRadiusText:
      store?.deliveryRadiusKm != null
        ? `${formatKm(store.deliveryRadiusKm)} km`
        : null,
    preparationText:
      store?.preparationTimeMinutes != null
        ? `${store.preparationTimeMinutes} min`
        : null,
    openingHours: store ? buildOpeningHours(store) : [],
  };
}
