import type {
  Order,
  OrderCancellation,
  OrderCancellationDTO,
  OrderDeliveryAddressDTO,
  OrderDTO,
  OrderStatus,
  OrderStatusDTO,
} from "@/Customer/Types/orders";
import { api } from "@/Shared/Api/apiConfig";

// Usada quando o item do pedido não traz foto
const DEFAULT_IMAGE = require("../../../assets/Images/detail_1.jpg");

const ORDER_STATUS_MAP: Record<OrderStatusDTO, OrderStatus> = {
  AWAITING_ACCEPTANCE: "pending",
  CONFIRMED: "confirmed",
  PREPARING: "preparing",
  READY_FOR_PICKUP: "ready_for_pickup",
  OUT_FOR_DELIVERY: "delivering",
  DELIVERED: "delivered",
  CANCELED: "canceled",
};

function mapOrderStatus(status?: string): OrderStatus {
  return (status && ORDER_STATUS_MAP[status as OrderStatusDTO]) || "pending";
}

const CANCELLATION_REASON_LABELS: Record<string, string> = {
  // Recusa da loja (StoreRejectionReason)
  ITEM_UNAVAILABLE: "item indisponível",
  STORE_CLOSED: "loja fechada",
  OUT_OF_DELIVERY_AREA: "endereço fora da área de entrega",
  HIGH_DEMAND: "alta demanda na loja",
  // Cancelamento pelo cliente (ClientCancellationReason)
  CHANGED_MIND: "desistência da compra",
  ORDERED_BY_MISTAKE: "pedido feito por engano",
  WRONG_ADDRESS: "endereço de entrega errado",
  TAKING_TOO_LONG: "demora no atendimento",
  OTHER: "outro motivo",
};

function mapCancellation(
  dto?: OrderCancellationDTO | null,
): OrderCancellation | undefined {
  if (!dto?.canceledBy) return undefined;

  const reason = dto.reason ? CANCELLATION_REASON_LABELS[dto.reason] : null;

  if (dto.canceledBy === "SYSTEM") {
    return {
      canceledBy: "system",
      description: "Cancelado automaticamente: a loja não aceitou a tempo",
    };
  }

  if (dto.canceledBy === "STORE") {
    return {
      canceledBy: "store",
      description: reason
        ? `Recusado pela loja: ${reason}`
        : "Recusado pela loja",
    };
  }

  return {
    canceledBy: "client",
    description: reason
      ? `Cancelado por você: ${reason}`
      : "Cancelado por você",
  };
}

function formatTime(value?: string | null) {
  if (!value) return undefined;

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return undefined;

  return date.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatOrderDate(value?: string) {
  if (!value) return "";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";

  return date.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// "rua, número - complemento · bairro · cidade/UF", omitindo partes vazias
function formatAddress(address?: OrderDeliveryAddressDTO | null) {
  if (!address) return undefined;

  const streetLine = [address.street, address.number]
    .filter(Boolean)
    .join(", ");
  const firstPart = [streetLine, address.complement]
    .filter(Boolean)
    .join(" - ");
  const cityPart = [address.city, address.state].filter(Boolean).join("/");

  const result = [firstPart, address.neighborhood, cityPart]
    .filter(Boolean)
    .join(" · ");

  return result || undefined;
}

function mapOrder(dto: OrderDTO): Order {
  const storeName = dto.storeName ?? "";

  const products = (dto.items ?? []).map((item, index) => ({
    id: String(item.id ?? index),
    name: item.productName ?? "",
    image: item.photoUrl ? { uri: item.photoUrl } : DEFAULT_IMAGE,
    size: item.size,
    quantity: item.quantity ?? 0,
    price: item.unitPrice ?? 0,
    storeName,
  }));

  return {
    id: String(dto.id ?? ""),
    protocol: `#${dto.id ?? ""}`,
    store: storeName,
    date: formatOrderDate(dto.createdAt),
    productName: products[0]?.name ?? "",
    itemCount: products.reduce((sum, product) => sum + product.quantity, 0),
    total: dto.totalAmount ?? 0,
    status: mapOrderStatus(dto.status),
    image: products[0]?.image ?? DEFAULT_IMAGE,
    products,
    subtotal: dto.itemsSubtotal ?? 0,
    deliveryFee: dto.shippingAmount ?? 0,
    discount: 0,
    paymentMethod: dto.payment?.method === "PIX" ? "pix" : "card",
    address: formatAddress(dto.deliveryAddress),
    acceptanceDeadline: formatTime(dto.acceptanceDeadline),
    cancellation: mapCancellation(dto.cancellation),
  };
}

/**
 * GET /orders
 */
async function fetchOrders(): Promise<Order[]> {
  const response = await api.get<OrderDTO[]>("/orders");
  return (response.data ?? []).map(mapOrder);
}

/**
 * GET /orders/{id}
 */
async function fetchOrder(id: string): Promise<Order> {
  const response = await api.get<OrderDTO>(`/orders/${id}`);
  return mapOrder(response.data);
}

export { fetchOrder, fetchOrders, formatAddress, mapOrder, mapOrderStatus };
