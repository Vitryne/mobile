import { Pressable, Text, View } from "react-native";

import type { Store } from "../../../../../Customer/Types/store";
import { RemoteImage } from "../../../../../Shared/Components/RemoteImage";
import { styles } from "./styles";

export type StoreCardProps = {
  store: Store;
  onPress?: () => void;
};

export function StoreCard({ store, onPress }: StoreCardProps) {
  const imageUrl = store.bannerUrl ?? store.photoUrl;

  const details = [
    store.mainCategory,
    store.preparationTimeMinutes !== null
      ? `${store.preparationTimeMinutes} min`
      : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <Pressable
      style={styles.card}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={store.name}
    >
      <View style={styles.image_area}>
        <RemoteImage
          uri={imageUrl}
          style={styles.image}
          fallbackIcon="storefront-outline"
          iconSize={32}
        />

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
            {store.isOpen ? "Aberta" : "Fechada"}
          </Text>
        </View>
      </View>

      <Text style={styles.name} numberOfLines={1}>
        {store.name}
      </Text>

      {details ? (
        <Text style={styles.details} numberOfLines={1}>
          {details}
        </Text>
      ) : null}
    </Pressable>
  );
}
