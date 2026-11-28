import type { StoreProductsTabProps } from "@/Customer/Types/storeProfile";
import { colors, spacing } from "@/Shared/Styles/commonStyles";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { ProductCard } from "../../../Home/Components/ProductCard";
import { PRODUCT_GAP, styles } from "./styles";

export function StoreProductsTab({
  products,
  totalCount,
  categories,
  selectedCategory,
  loading,
  error,
  favorites,
  onSelectCategory,
  onToggleFavorite,
  onOpenProduct,
  onReload,
}: StoreProductsTabProps) {
  const { width } = useWindowDimensions();
  const cardWidth = (width - spacing.md * 2 - PRODUCT_GAP) / 2;

  if (loading) {
    return (
      <View style={styles.feedback}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.feedback}>
        <Text style={[styles.message, styles.message_error]}>{error}</Text>

        <Pressable onPress={onReload} hitSlop={8} accessibilityRole="button">
          <Text style={styles.link}>Tentar novamente</Text>
        </Pressable>
      </View>
    );
  }

  if (totalCount === 0) {
    return (
      <View style={styles.feedback}>
        <Text style={styles.message}>Esta loja ainda não tem produtos</Text>
      </View>
    );
  }

  const chips: { key: string; label: string; value: string | null }[] = [
    { key: "all", label: "Todos", value: null },
    ...categories.map((category) => ({
      key: category,
      label: category,
      value: category,
    })),
  ];

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chips}
      >
        {chips.map((chip) => {
          const isSelected = chip.value === selectedCategory;

          return (
            <Pressable
              key={chip.key}
              style={[styles.chip, isSelected && styles.chip_selected]}
              onPress={() => onSelectCategory(chip.value)}
              accessibilityRole="button"
              accessibilityState={{ selected: isSelected }}
            >
              <Text
                style={[
                  styles.chip_text,
                  isSelected && styles.chip_text_selected,
                ]}
              >
                {chip.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={styles.grid}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            store={product.type}
            price={product.finalPrice}
            oldPrice={product.onSale ? product.price : undefined}
            discount={
              product.onSale && product.discountPercent > 0
                ? product.discountPercent
                : undefined
            }
            image={
              product.photoUrls[0] ? { uri: product.photoUrls[0] } : undefined
            }
            favorite={!!favorites[product.id]}
            onToggleFavorite={() => onToggleFavorite(product.id)}
            onPress={() => onOpenProduct(product.id)}
            style={{ width: cardWidth }}
          />
        ))}
      </View>
    </View>
  );
}
