import type {
  Store,
  StoreCatalogItemDTO,
  StoresPage,
} from "@/Customer/Types/store";
import { api } from "@/Shared/Api/apiConfig";
import type { PageResponseDTO } from "@/Shared/Types/page";

// Máximo aceito pelo backend por página
const MAX_PAGE_SIZE = 50;

// Lojas já recebidas, por id (usado por getStoreById)
const storeCache = new Map<number, Store>();

function mapStore(dto: StoreCatalogItemDTO): Store {
  return {
    id: dto.id ?? 0,
    name: dto.name ?? "",
    description: dto.description || null,
    mainCategory: dto.mainCategory || null,
    deliveryRadiusKm: dto.deliveryRadiusKm ?? null,
    preparationTimeMinutes: dto.preparationTimeMinutes ?? null,
    photoUrl: dto.photoUrl || null,
    bannerUrl: dto.bannerUrl || null,
    tags: dto.tags ?? [],
    openingPeriods: (dto.openingPeriods ?? []).map((period) => ({
      dayOfWeek: period.dayOfWeek ?? "",
      opensAt: period.opensAt ?? "",
      closesAt: period.closesAt ?? "",
    })),
    isOpen: dto.isOpen ?? false,
  };
}

/**
 * GET /stores?page={page}&size={size}
 */
async function getStores(page: number, size: number): Promise<StoresPage> {
  const response = await api.get<PageResponseDTO<StoreCatalogItemDTO>>(
    `/stores?page=${page}&size=${size}`,
  );
  const data = response.data;
  const items = (data.content ?? []).map(mapStore);

  items.forEach((store) => storeCache.set(store.id, store));

  return {
    items,
    page: data.page ?? page,
    totalPages: data.totalPages ?? 0,
  };
}

/**
 * Loja pelo id; null quando não está entre as lojas ativas.
 * Temporário: percorre GET /stores até achar a loja, até o back criar
 * GET /stores/{id}. O resultado fica em cache para não repetir a busca;
 * `force` ignora o cache (pull-to-refresh).
 */
async function getStoreById(
  id: number,
  options: { force?: boolean } = {},
): Promise<Store | null> {
  const cached = options.force ? undefined : storeCache.get(id);
  if (cached) return cached;

  let page = 0;
  let totalPages = 1;

  while (page < totalPages) {
    const result = await getStores(page, MAX_PAGE_SIZE);
    const found = result.items.find((store) => store.id === id);

    if (found) return found;

    totalPages = result.totalPages;
    page++;
  }

  return null;
}

export { getStoreById, getStores };
