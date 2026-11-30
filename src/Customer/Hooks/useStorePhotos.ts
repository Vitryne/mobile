import { getStoreById } from "@/Customer/Api/stores";
import { useEffect, useRef, useState } from "react";

// Logo (photoUrl) de cada loja, buscada uma única vez por loja distinta
export function useStorePhotos(storeIds: (number | null)[]) {
  const [photos, setPhotos] = useState<Record<number, string | null>>({});
  const resolvedIds = useRef(new Set<number>());

  const idsKey = Array.from(
    new Set(storeIds.filter((id): id is number => id !== null)),
  )
    .sort((a, b) => a - b)
    .join(",");

  useEffect(() => {
    if (!idsKey) return;

    let active = true;

    const pendingIds = idsKey
      .split(",")
      .map(Number)
      .filter((id) => !resolvedIds.current.has(id));

    async function loadPhotos() {
      // Em sequência: a primeira busca já preenche o cache com várias lojas
      for (const id of pendingIds) {
        try {
          const store = await getStoreById(id);

          if (!active) return;

          resolvedIds.current.add(id);

          setPhotos((current) => ({
            ...current,
            [id]: store?.photoUrl ?? null,
          }));
        } catch {
          if (!active) return;
        }
      }
    }

    loadPhotos();

    return () => {
      active = false;
    };
  }, [idsKey]);

  return photos;
}
