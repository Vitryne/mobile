import { Text, View } from "react-native";
import { formatPrice } from "../../../../../Shared/Utils/formatPrice";
import type { OrderConfirmedSummaryProps } from "../../../../Types/orderConfirmed";
import { styles } from "./styles";

export default function ConfirmedSummary({
  protocol,
  total,
  orderCount,
}: OrderConfirmedSummaryProps) {
  return (
    <View style={styles.container}>
      <View style={styles.info}>
        <Text style={styles.label}>
          {orderCount > 1 ? "PROTOCOLOS" : "PROTOCOLO"}
        </Text>
        <Text style={styles.value}>{protocol}</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.info}>
        <Text style={styles.label}>TOTAL</Text>
        <Text style={styles.value}>{formatPrice(total)}</Text>
      </View>
    </View>
  );
}
