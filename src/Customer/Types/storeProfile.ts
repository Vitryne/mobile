import type { Product } from "./product";
import type { Store } from "./store";

export type StoreProfileTab = "products" | "about" | "reviews";

export type OpeningHoursRow = {
  day: string;
  hours: string;
};

export type StoreReviewsSummary = {
  rating: number;
  total: number;
  distribution: { stars: number; percent: number }[];
};

export type StoreReview = {
  id: string;
  name: string;
  initials: string;
  time: string;
  rating: number;
  text: string;
};

export type StoreHeaderProps = {
  store: Store;
  initials: string;
  deliveryRadiusText: string | null;
  preparationText: string | null;
  rating: number;
  reviewCount: number;
  cartCount: number;
  onBack: () => void;
  onGoToCart: () => void;
};

export type StoreTabsProps = {
  activeTab: StoreProfileTab;
  productCount: number;
  reviewCount: number;
  onChange: (tab: StoreProfileTab) => void;
};

export type StoreReviewsTabProps = {
  summary: StoreReviewsSummary;
  reviews: StoreReview[];
};

export type RatingStarsProps = {
  rating: number;
  size?: number;
};

export type StoreProductsTabProps = {
  products: Product[];
  totalCount: number;
  categories: string[];
  selectedCategory: string | null;
  loading: boolean;
  error: string | null;
  favorites: Record<number, boolean>;
  onSelectCategory: (category: string | null) => void;
  onToggleFavorite: (productId: number) => void;
  onOpenProduct: (productId: number) => void;
  onReload: () => void;
};

export type StoreAboutTabProps = {
  store: Store;
  openingHours: OpeningHoursRow[];
};
