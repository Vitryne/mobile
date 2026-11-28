import type {
  Product,
  ProductClientResponseDTO,
} from "@/Customer/Types/product";
import { api } from "@/Shared/Api/apiConfig";
import type { PageResponse, PageResponseDTO } from "@/Shared/Types/page";

function mapProduct(dto: ProductClientResponseDTO): Product {
  const price = dto.price ?? 0;
  const finalPrice = dto.finalPrice ?? price;
  const onSale = dto.onSale ?? false;

  return {
    id: dto.id ?? 0,
    name: dto.name ?? "",
    description: dto.description ?? "",
    type: dto.type ?? "",
    color: dto.color ?? "",
    rating: dto.rating ?? null,
    price,
    finalPrice,
    onSale,
    discountPercent:
      onSale && price > 0
        ? Math.max(0, Math.round((1 - finalPrice / price) * 100))
        : 0,
    photoUrls: dto.photoUrls ?? [],
    sizes: (dto.availableSizes ?? []).map((size) => ({
      id: size.id ?? 0,
      label: size.size ?? "",
      quantity: size.quantity ?? 0,
      available: size.available ?? false,
    })),
    isAvailable: dto.availableProduct ?? false,
    isNew: dto.newProduct ?? false,
  };
}

/**
 * GET /product/client/{id}
 */
async function fetchProduct(id: number): Promise<Product> {
  const response = await api.get<ProductClientResponseDTO>(
    `/product/client/${id}`,
  );
  console.log("fetchProduct response:", response.data); // Log the response data for debugging
  return mapProduct(response.data);
}

// Máximo aceito pelo backend por página
const PRODUCTS_PAGE_SIZE = 50;

/**
 * GET /product?page={page}&size={size}
 */
async function fetchProductsPage(
  page: number,
  size: number = PRODUCTS_PAGE_SIZE,
): Promise<PageResponse<Product>> {
  const response = await api.get<PageResponseDTO<ProductClientResponseDTO>>(
    `/product?page=${page}&size=${size}`,
  );
  const data = response.data;

  return {
    content: (data.content ?? []).map(mapProduct),
    page: data.page ?? page,
    size: data.size ?? size,
    totalElements: data.totalElements ?? 0,
    totalPages: data.totalPages ?? 0,
  };
}

/**
 * Busca todas as páginas do catálogo (Home e Categoria filtram no app)
 */
async function fetchProducts(): Promise<Product[]> {
  const first = await fetchProductsPage(0);
  const products = [...first.content];

  for (let page = 1; page < first.totalPages; page++) {
    const next = await fetchProductsPage(page);
    products.push(...next.content);
  }

  return products;
}

export { fetchProduct, fetchProducts, fetchProductsPage };
