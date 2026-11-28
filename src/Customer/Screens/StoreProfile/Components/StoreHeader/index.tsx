import type { StoreHeaderProps } from "@/Customer/Types/storeProfile";
import { BackButton } from "@/Shared/Components/BackButton";
import { IconButton } from "@/Shared/Components/IconButton";
import { useTopInset } from "@/Shared/Hooks/useTopInset";
import { colors } from "@/Shared/Styles/commonStyles";
import { formatRating } from "@/Shared/Utils/formatRating";
import { Feather, Ionicons } from "@expo/vector-icons";
import type { ComponentProps } from "react";
import { Image, Text, View } from "react-native";
import { styles } from "./styles";

type Indicator = {
  key: string;
  icon: ComponentProps<typeof Ionicons>["name"];
  iconColor: string;
  value: string;
  label: string;
};

export function StoreHeader({
  store,
  initials,
  deliveryRadiusText,
  preparationText,
  rating,
  reviewCount,
  cartCount,
  onBack,
  onGoToCart,
}: StoreHeaderProps) {
  const topInset = useTopInset();

  const indicators: Indicator[] = [
    {
      key: "rating",
      icon: "star",
      iconColor: colors.warning,
      value: formatRating(rating),
      label: `${reviewCount} avaliações`,
    },
    deliveryRadiusText
      ? {
          key: "radius",
          icon: "location-outline",
          iconColor: colors.primary,
          value: deliveryRadiusText,
          label: "raio de entrega",
        }
      : null,
    preparationText
      ? {
          key: "preparation",
          icon: "time-outline",
          iconColor: colors.primary,
          value: preparationText,
          label: "preparo",
        }
      : null,
  ].filter((indicator): indicator is Indicator => indicator !== null);

  return (
    <View>
      <View style={styles.banner}>
        {store.bannerUrl ? (
          <Image
            source={{ uri: store.bannerUrl }}
            style={styles.banner_image}
            resizeMode="cover"
          />
        ) : null}

        <View style={[styles.actions, { top: topInset }]}>
          <BackButton onPress={onBack} />

          <IconButton
            icon={<Feather name="shopping-bag" size={20} color={colors.text} />}
            onPress={onGoToCart}
            accessibilityLabel="Sacola"
            badge={cartCount}
          />
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.card_top}>
          {store.photoUrl ? (
            <Image
              source={{ uri: store.photoUrl }}
              style={styles.logo}
              resizeMode="cover"
            />
          ) : (
            <View style={[styles.logo, styles.logo_placeholder]}>
              <Text style={styles.logo_initials}>{initials}</Text>
            </View>
          )}

          <View style={styles.info}>
            <Text style={styles.name} numberOfLines={1}>
              {store.name}
            </Text>

            {store.mainCategory ? (
              <Text style={styles.category} numberOfLines={1}>
                {store.mainCategory}
              </Text>
            ) : null}
          </View>

          <View
            style={[
              styles.status_badge,
              store.isOpen
                ? styles.status_badge_open
                : styles.status_badge_closed,
            ]}
          >
            <Text
              style={[
                styles.status_text,
                store.isOpen
                  ? styles.status_text_open
                  : styles.status_text_closed,
              ]}
            >
              {store.isOpen ? "ABERTA" : "FECHADA"}
            </Text>
          </View>
        </View>

        <View style={styles.indicators}>
          {indicators.map((indicator) => (
            <View key={indicator.key} style={styles.indicator}>
              <View style={styles.indicator_value_row}>
                <Ionicons
                  name={indicator.icon}
                  size={14}
                  color={indicator.iconColor}
                />
                <Text style={styles.indicator_value}>{indicator.value}</Text>
              </View>

              <Text style={styles.indicator_label}>{indicator.label}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}
