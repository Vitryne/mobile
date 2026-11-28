import type { ProductStoreProps } from "@/Customer/Types/product";
import { Image, Pressable, Text, View } from "react-native";
import { styles } from "./styles";

export function ProductStore({ store, onPress }: ProductStoreProps) {
  return (
    <Pressable
      style={styles.container}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Ver loja ${store.name}`}
    >
      {store.photoUrl ? (
        <Image
          source={{ uri: store.photoUrl }}
          style={styles.avatar}
          resizeMode="cover"
        />
      ) : (
        <View style={[styles.avatar, styles.avatar_placeholder]}>
          {store.initials ? (
            <Text style={styles.avatar_text}>{store.initials}</Text>
          ) : null}
        </View>
      )}

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {store.name}
        </Text>

        {store.isLoading ? (
          <View style={styles.details_placeholder} />
        ) : store.details ? (
          <Text style={styles.details} numberOfLines={1}>
            {store.details}
          </Text>
        ) : null}
      </View>

      {store.isLoading ? (
        <View style={styles.status_placeholder} />
      ) : store.isOpen !== null ? (
        <View style={[styles.status, !store.isOpen && styles.status_closed]}>
          <Text
            style={[
              styles.status_text,
              !store.isOpen && styles.status_text_closed,
            ]}
          >
            {store.isOpen ? "ABERTA" : "FECHADA"}
          </Text>
        </View>
      ) : null}
    </Pressable>
  );
}
