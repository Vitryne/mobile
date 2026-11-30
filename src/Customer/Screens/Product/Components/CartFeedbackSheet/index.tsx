import type { CartFeedbackSheetProps } from "@/Customer/Types/product";
import { BottomSheetModal } from "@/Shared/Components/BottomSheetModal";
import { RemoteImage } from "@/Shared/Components/RemoteImage";
import { colors, spacing } from "@/Shared/Styles/commonStyles";
import { formatPrice } from "@/Shared/Utils/formatPrice";
import { Feather } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { styles } from "./styles";

export function CartFeedbackSheet({
  feedback,
  onClose,
  onGoToCart,
}: CartFeedbackSheetProps) {
  const insets = useSafeAreaInsets();

  const isAdded = feedback?.type === "added";

  return (
    <BottomSheetModal
      visible={feedback !== null}
      onClose={onClose}
      sheetStyle={[styles.sheet, { paddingBottom: spacing.lg + insets.bottom }]}
    >
      <View style={styles.handle} />

      <View style={styles.header}>
        <View
          style={[
            styles.status_icon,
            isAdded ? styles.status_icon_success : styles.status_icon_error,
          ]}
        >
          <Feather
            name={isAdded ? "check" : "alert-circle"}
            size={20}
            color={isAdded ? colors.success : colors.danger}
          />
        </View>

        <View style={styles.header_text}>
          <Text style={styles.title}>
            {feedback?.type === "added"
              ? "Adicionado à sacola"
              : feedback?.title}
          </Text>

          <Text style={styles.subtitle}>
            {feedback?.type === "added"
              ? `Você tem ${feedback.cartCount} ${feedback.cartCount === 1 ? "item" : "itens"} na sacola`
              : feedback?.message}
          </Text>
        </View>

        <TouchableOpacity
          onPress={onClose}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Fechar"
        >
          <Feather name="x" size={22} color={colors.text} />
        </TouchableOpacity>
      </View>

      {feedback?.type === "added" ? (
        <>
          <View style={styles.product}>
            <RemoteImage uri={feedback.photoUrl} style={styles.product_image} />

            <View style={styles.product_info}>
              <Text style={styles.product_name} numberOfLines={2}>
                {feedback.name}
              </Text>

              <Text style={styles.product_size}>Tamanho {feedback.size}</Text>
            </View>

            <Text style={styles.product_price}>
              {formatPrice(feedback.price)}
            </Text>
          </View>

          <View style={styles.buttons}>
            <TouchableOpacity
              style={styles.secondary_button}
              onPress={onClose}
              accessibilityRole="button"
            >
              <Text style={styles.secondary_text}>Continuar comprando</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.primary_button}
              onPress={onGoToCart}
              accessibilityRole="button"
            >
              <Feather name="shopping-bag" size={16} color={colors.white} />
              <Text style={styles.primary_text}>Ver sacola</Text>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        <View style={styles.buttons}>
          <TouchableOpacity
            style={styles.primary_button}
            onPress={onClose}
            accessibilityRole="button"
          >
            <Text style={styles.primary_text}>Entendi</Text>
          </TouchableOpacity>
        </View>
      )}
    </BottomSheetModal>
  );
}
