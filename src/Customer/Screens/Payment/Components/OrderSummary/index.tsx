import { Feather } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import { RemoteImage } from "../../../../../Shared/Components/RemoteImage";
import { colors } from "../../../../../Shared/Styles/commonStyles";
import { formatPrice } from "../../../../../Shared/Utils/formatPrice";
import type { OrderSummaryProps } from "../../../..//Types/payment";
import { styles } from "./styles";

export default function OrderSummary({
  items,
  stores,
  subtotal,
  delivery,
  total,
  onCoupon,
}: OrderSummaryProps) {
  const hasManyStores = stores.length > 1;

  const groups = hasManyStores
    ? stores
    : [{ id: 0, name: "", items, shipping: delivery }];

  return (
    <View style={styles.container}>
      <View style={styles.headingRow}>
        <Text style={styles.heading}>Produtos</Text>
        <Text style={styles.count}>
          {items.length} {items.length === 1 ? "item" : "itens"}
          {hasManyStores ? ` · ${stores.length} lojas` : ""}
        </Text>
      </View>
      <View style={styles.card}>
        <View>
          {groups.map((group) => (
            <View key={group.id}>
              {hasManyStores && (
                <View style={styles.store_row}>
                  <Feather
                    name="shopping-bag"
                    size={12}
                    color={colors.primary}
                  />
                  <Text numberOfLines={1} style={styles.store_name}>
                    {group.name}
                  </Text>
                </View>
              )}
              {group.items.map((item) => (
                <View key={item.id} style={styles.item}>
                  <RemoteImage uri={item.photoUrl} style={styles.image} />
                  <View style={styles.details}>
                    <Text numberOfLines={1} style={styles.name}>
                      {item.name}
                    </Text>
                    <Text numberOfLines={2} style={styles.subtitle}>
                      Tam. {item.size} · {item.quantity} uni
                    </Text>
                  </View>
                  <Text style={styles.price}>{formatPrice(item.subtotal)}</Text>
                </View>
              ))}
            </View>
          ))}
        </View>
        <Pressable style={styles.coupon} onPress={onCoupon}>
          <Feather name="tag" size={13} color={colors.primary} />
          <Text style={styles.couponLabel}>Adicionar cupom</Text>
          <Text style={styles.couponValue}>Nenhum aplicado</Text>
        </Pressable>
        <View style={styles.totals}>
          <View style={styles.row}>
            <Text style={styles.muted}>Subtotal</Text>
            <Text style={styles.amount}>{formatPrice(subtotal)}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.muted}>
              {hasManyStores ? `Entrega (${stores.length} lojas)` : "Entrega"}
            </Text>
            <Text style={styles.amount}>{formatPrice(delivery)}</Text>
          </View>
          <View style={[styles.row, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{formatPrice(total)}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}
