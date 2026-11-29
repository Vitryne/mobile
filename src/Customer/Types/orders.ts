import type { ImageSourcePropType } from "react-native";

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "preparing"
  | "ready_for_pickup"
  | "delivering"
  | "delivered"
  | "canceled";

// Quem cancelou: o próprio cliente, a loja (recusa) ou o sistema (prazo de aceite)
export type OrderCanceledBy = "client" | "store" | "system";

export type OrderCancellation = {
  canceledBy: OrderCanceledBy;
  // Texto pronto para exibir, ex.: "Recusado pela loja: item indisponível"
  description: string;
};

export type OrderProduct = {
  id: string;
  name: string;
  image: ImageSourcePropType;
  size?: string;
  quantity?: number;
  price?: number;
  storeName?: string;
};

export type Order = {
  id: string;
  protocol: string;
  store: string;
  date: string;
  productName: string;
  itemCount: number;
  total: number;
  status: OrderStatus;
  image: ImageSourcePropType;
  products: OrderProduct[];
  estimatedTime?: string;
  subtotal?: number;
  deliveryFee?: number;
  discount?: number;
  paymentMethod?: "pix" | "card";
  address?: string;
  pickupCode?: string;
  deliveryCode?: string;
  // Horário-limite (HH:mm) para a loja aceitar; só em "pending"
  acceptanceDeadline?: string;
  // Só em pedidos cancelados
  cancellation?: OrderCancellation;
};

export type FeaturedOrderProps = {
  order: Order;
  onPressDetails?: (order: Order) => void;
};

export type OrderHistoryCardProps = {
  order: Order;
  onPress?: (order: Order) => void;
};

export type OrderItemDTO = {
  id?: number;
  stockId?: number;
  productName?: string;
  photoUrl?: string | null;
  size?: string;
  quantity?: number;
  unitPrice?: number;
  subtotal?: number;
};

export type OrderPaymentDTO = {
  id?: number;
  amount?: number;
  method?: "CREDIT_CARD" | "DEBIT_CARD" | "PIX";
  result?: "APPROVED" | "DECLINED";
  createdAt?: string;
};

export type OrderDeliveryAddressDTO = {
  zipCode?: string;
  street?: string;
  number?: string;
  neighborhood?: string;
  complement?: string;
  city?: string;
  state?: string;
};

// Ciclo de vida no backend (OrderStatus.java):
// AWAITING_ACCEPTANCE → CONFIRMED → PREPARING → READY_FOR_PICKUP → OUT_FOR_DELIVERY → DELIVERED
// CANCELED: recusa da loja, cancelamento pelo cliente ou prazo de aceite vencido
export type OrderStatusDTO =
  | "AWAITING_ACCEPTANCE"
  | "CONFIRMED"
  | "PREPARING"
  | "READY_FOR_PICKUP"
  | "OUT_FOR_DELIVERY"
  | "DELIVERED"
  | "CANCELED";

export type OrderCancellationDTO = {
  canceledBy?: "CLIENT" | "STORE" | "SYSTEM";
  // STORE: StoreRejectionReason; CLIENT: ClientCancellationReason; SYSTEM: ACCEPTANCE_TIMEOUT
  reason?: string;
  canceledAt?: string;
};

export type OrderDTO = {
  id?: number;
  userId?: number;
  storeId?: number;
  storeName?: string;
  status?: OrderStatusDTO;
  acceptanceDeadline?: string | null;
  cancellation?: OrderCancellationDTO | null;
  itemsSubtotal?: number;
  shippingAmount?: number;
  totalAmount?: number;
  deliveryAddress?: OrderDeliveryAddressDTO | null;
  payment?: OrderPaymentDTO | null;
  items?: OrderItemDTO[];
  createdAt?: string;
  updatedAt?: string;
};
