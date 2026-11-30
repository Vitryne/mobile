import type { CartItem } from "@/Customer/Types/cart";
import { colors } from "@/Shared/Styles/commonStyles";
import { formatPrice } from "@/Shared/Utils/formatPrice";
import { Ionicons } from "@expo/vector-icons";
import { RemoteImage } from "@/Shared/Components/RemoteImage";
import { Text, TouchableOpacity, View } from "react-native";
import { styles } from "./styles";

type Props = {
  item: CartItem;
  onIncrease: (item: CartItem) => void;
  onDecrease: (item: CartItem) => void;
};

export default function CartItemRow({ item, onIncrease, onDecrease }: Props) {
  return (
    <View style={styles.container}>
      <RemoteImage uri={item.photoUrl} style={styles.image} />

      <View style={styles.info}>
        <View>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.size}>Tamanho {item.size}</Text>
        </View>

        <View style={styles.bottom_row}>
          <View style={styles.stepper}>
            <TouchableOpacity
              style={styles.stepper_button}
              onPress={() => onDecrease(item)}
            >
              <Ionicons name="remove" size={16} color={colors.text} />
            </TouchableOpacity>

            <Text style={styles.quantity}>{item.quantity}</Text>

            <TouchableOpacity
              style={styles.stepper_button}
              onPress={() => onIncrease(item)}
            >
              <Ionicons name="add" size={16} color={colors.text} />
            </TouchableOpacity>
          </View>

          <Text style={styles.price}>{formatPrice(item.subtotal)}</Text>
        </View>
      </View>
    </View>
  );
}
