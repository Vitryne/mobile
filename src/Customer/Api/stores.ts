import type {
  Store,
  StoreCatalogItemDTO,
  StoresPage,
} from "@/Customer/Types/store";
import { api } from "@/Shared/Api/apiConfig";
import type { PageResponseDTO } from "@/Shared/Types/page";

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

  return {
    items: (data.content ?? []).map(mapStore),
    page: data.page ?? page,
    totalPages: data.totalPages ?? 0,
  };
}

export { getStores };
