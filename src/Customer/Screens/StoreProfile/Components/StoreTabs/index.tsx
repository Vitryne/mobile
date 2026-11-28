import type {
  StoreProfileTab,
  StoreTabsProps,
} from "@/Customer/Types/storeProfile";
import { Pressable, Text, View } from "react-native";
import { styles } from "./styles";

const TABS: { key: StoreProfileTab; label: string }[] = [
  { key: "products", label: "Produtos" },
  { key: "about", label: "Sobre" },
  { key: "reviews", label: "Avaliações" },
];

export function StoreTabs({
  activeTab,
  productCount,
  reviewCount,
  onChange,
}: StoreTabsProps) {
  const counts: Partial<Record<StoreProfileTab, number>> = {
    products: productCount,
    reviews: reviewCount,
  };

  return (
    <View style={styles.container}>
      {TABS.map((tab) => {
        const isActive = tab.key === activeTab;
        const count = counts[tab.key];

        return (
          <Pressable
            key={tab.key}
            style={({ pressed }) => [styles.tab, pressed && styles.tab_pressed]}
            onPress={() => onChange(tab.key)}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
          >
            <View style={styles.label_row}>
              <Text style={[styles.label, isActive && styles.label_active]}>
                {tab.label}
              </Text>

              {count !== undefined ? (
                <Text style={styles.count}>{count}</Text>
              ) : null}
            </View>

            <View
              style={[styles.indicator, isActive && styles.indicator_active]}
            />
          </Pressable>
        );
      })}
    </View>
  );
}
