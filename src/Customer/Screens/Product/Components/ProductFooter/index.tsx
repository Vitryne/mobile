import type { ProductFooterProps } from "@/Customer/Types/product";
import { PrimaryButton } from "@/Shared/Components/PrimaryButton";
import { colors } from "@/Shared/Styles/commonStyles";
import { Ionicons } from "@expo/vector-icons";
import { TouchableOpacity, View } from "react-native";
import { styles } from "./styles";

export function ProductFooter({
  price,
  isFavorite,
  isAdding,
  onToggleFavorite,
  onAddToCart,
}: ProductFooterProps) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.favorite_button}
        activeOpacity={0.8}
        onPress={onToggleFavorite}
      >
        <Ionicons
          name={isFavorite ? "heart" : "heart-outline"}
          size={22}
          color={colors.primary}
        />
      </TouchableOpacity>

      <PrimaryButton
        label={isAdding ? "Adicionando..." : `Adicionar · ${price}`}
        onPress={onAddToCart}
        disabled={isAdding}
        icon="shopping-bag"
        style={styles.add_button}
      />
    </View>
  );
}
