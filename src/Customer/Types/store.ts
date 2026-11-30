export type OpeningPeriodDTO = {
  dayOfWeek?: string;
  opensAt?: string;
  closesAt?: string;
};

export type StoreCatalogItemDTO = {
  id?: number;
  name?: string;
  description?: string | null;
  mainCategory?: string | null;
  deliveryRadiusKm?: number | null;
  preparationTimeMinutes?: number | null;
  photoUrl?: string | null;
  bannerUrl?: string | null;
  tags?: string[];
  openingPeriods?: OpeningPeriodDTO[];
  isOpen?: boolean;
};

export type OpeningPeriod = {
  dayOfWeek: string;
  opensAt: string;
  closesAt: string;
};

export type Store = {
  id: number;
  name: string;
  description: string | null;
  mainCategory: string | null;
  deliveryRadiusKm: number | null;
  preparationTimeMinutes: number | null;
  photoUrl: string | null;
  bannerUrl: string | null;
  tags: string[];
  openingPeriods: OpeningPeriod[];
  isOpen: boolean;
};

export type StoresPage = {
  items: Store[];
  page: number;
  totalPages: number;
};
