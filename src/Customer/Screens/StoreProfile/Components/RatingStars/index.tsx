import type { RatingStarsProps } from "@/Customer/Types/storeProfile";
import { colors } from "@/Shared/Styles/commonStyles";
import { Ionicons } from "@expo/vector-icons";
import { View } from "react-native";
import { styles } from "./styles";

export function RatingStars({ rating, size = 12 }: RatingStarsProps) {
  const filled = Math.round(rating);

  return (
    <View style={styles.container}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Ionicons
          key={star}
          name={star <= filled ? "star" : "star-outline"}
          size={size}
          color={colors.warning}
        />
      ))}
    </View>
  );
}
