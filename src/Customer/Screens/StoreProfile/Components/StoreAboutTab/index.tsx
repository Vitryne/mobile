import type { StoreAboutTabProps } from "@/Customer/Types/storeProfile";
import { colors } from "@/Shared/Styles/commonStyles";
import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";
import { styles } from "./styles";

export function StoreAboutTab({ store, openingHours }: StoreAboutTabProps) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.card_title}>Sobre a loja</Text>

        <Text style={styles.description}>
          {store.description ?? "Esta loja ainda não tem descrição."}
        </Text>

        {store.tags.length > 0 ? (
          <View style={styles.tags}>
            {store.tags.map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tag_text}>{tag.toUpperCase()}</Text>
              </View>
            ))}
          </View>
        ) : null}
      </View>

      <View style={styles.card}>
        <View style={styles.card_header}>
          <Text style={styles.card_title}>Horário de funcionamento</Text>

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

        {openingHours.map((row) => (
          <View key={row.day} style={styles.hours_row}>
            <Text style={styles.hours_day}>{row.day}</Text>
            <Text style={styles.hours_value}>{row.hours}</Text>
          </View>
        ))}
      </View>

      {store.preparationTimeMinutes !== null ? (
        <View style={styles.preparation}>
          <Ionicons name="time-outline" size={16} color={colors.primary} />

          <Text style={styles.preparation_text}>
            Tempo médio de preparo: {store.preparationTimeMinutes} min
          </Text>
        </View>
      ) : null}
    </View>
  );
}
