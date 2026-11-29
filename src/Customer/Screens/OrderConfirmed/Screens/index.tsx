import { Feather } from "@expo/vector-icons";
import {
  useNavigation,
  useRoute,
  type RouteProp,
} from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { PrimaryButton } from "../../../../Shared/Components/PrimaryButton";
import { colors } from "../../../../Shared/Styles/commonStyles";
import type { CustomerStackParamList } from "../../../Types/navigation";

import ConfirmedSummary from "../Components/ConfirmedSummary";
import { styles } from "./styles";

type Navigation = NativeStackNavigationProp<CustomerStackParamList>;

type ConfirmedRoute = RouteProp<CustomerStackParamList, "OrderConfirmed">;

export function OrderConfirmed() {
  const navigation = useNavigation<Navigation>();
  const route = useRoute<ConfirmedRoute>();

  const { protocol, total, orderCount } = route.params;

  const isMultiple = orderCount > 1;

  function handleTrackOrder() {
    navigation.navigate("MainTabs", { screen: "Orders" });
  }

  function handleContinueShopping() {
    navigation.navigate("MainTabs", { screen: "Home" });
  }

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.container}>
        <View style={styles.success_circle_outer}>
          <View style={styles.success_circle_inner}>
            <Feather name="check" size={50} color={colors.white} />
          </View>
        </View>

        <Text style={styles.title}>
          {isMultiple ? "Pedidos confirmados!" : "Pedido confirmado!"}
        </Text>

        <Text style={styles.description}>
          {isMultiple
            ? `Pagamento aprovado. Sua compra virou ${orderCount} pedidos, um por loja, e cada loja vai confirmar e preparar o seu em até 30 minutos.`
            : "Pagamento aprovado. A loja vai confirmar e preparar seu pedido em até 30 minutos."}
        </Text>

        <ConfirmedSummary
          protocol={protocol}
          total={total}
          orderCount={orderCount}
        />

        <View style={styles.actions}>
          <PrimaryButton
            label="Acompanhar pedido"
            onPress={handleTrackOrder}
            icon="file-text"
          />

          <Pressable
            style={styles.secondary_button}
            onPress={handleContinueShopping}
            accessibilityRole="button"
          >
            <Text style={styles.secondary_button_text}>
              Continuar comprando
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
