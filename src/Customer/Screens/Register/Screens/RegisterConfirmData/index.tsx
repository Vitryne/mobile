import { Feather } from "@expo/vector-icons";
import {
  type RouteProp,
  useNavigation,
  useRoute,
} from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

import { useCustomerSession } from "../../../../Context/customerSessionContext";
import { useRegister } from "../../../../Hooks/useRegister";
import type { CustomerStackParamList } from "../../../../Types/navigation";
import { PrimaryButton } from "@/Shared/Components/PrimaryButton";
import { ScreenFooter } from "@/Shared/Components/ScreenFooter";
import { ScreenHeader } from "@/Shared/Components/ScreenHeader";
import { commonStyles } from "@/Shared/Styles/commonStyles";
import { StepIndicator } from "@/Shared/Components/StepIndicator";
import { styles } from "./styles";

export function RegisterConfirmData() {
  const navigation =
    useNavigation<NativeStackNavigationProp<CustomerStackParamList>>();

  const route =
    useRoute<RouteProp<CustomerStackParamList, "RegisterConfirmData">>();

  const register = useRegister();

  const { registerCustomer, loginCustomer } = useCustomerSession();

  const {
    fullName,
    cpf,
    email,
    cep,
    city,
    state,
    street,
    number,
    neighborhood,
    complement,
  } = route.params;

  const formattedAddress = `${street}, ${number}${
    complement ? ` - ${complement}` : ""
  }`;

  async function handleFinish() {
    if (register.isSubmitting) return;

    const outcome = await register.handleSubmit({
      fullName,
      cpf,
      email,
      cep,
      city,
      state,
      street,
      number,
      neighborhood,
      complement,
    });

    if (outcome === "logged_in" || outcome === "registered") {
      registerCustomer({
        fullName,
        email,
      });
    }

    if (outcome === "logged_in") {
      loginCustomer(email);
      navigation.navigate("MainTabs", { screen: "Home" });
      return;
    }

    if (outcome === "registered") {
      navigation.navigate("Login");
    }
  }

  return (
    <View style={styles.container}>
      <ScreenHeader right={<StepIndicator currentStep={4} />} />

      <ScrollView
        style={commonStyles.flex_1}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Quase lá, confira tudo.</Text>

        <Text style={styles.subtitle}>Passo 4 de 4 · Confirmar</Text>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Dados pessoais</Text>

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() =>
                navigation.navigate("RegisterPersonalData", {
                  editMode: true,
                  fullName,
                  cpf,
                  email,
                  Address: {
                    cep,
                    city,
                    state,
                    street,
                    number,
                    neighborhood,
                    complement,
                  },
                })
              }
            >
              <Text style={styles.editText}>Editar</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.dataRow}>
            <Text style={styles.label}>Nome</Text>

            <Text style={styles.value}>{fullName}</Text>
          </View>

          <View style={styles.dataRow}>
            <Text style={styles.label}>CPF</Text>

            <Text style={styles.value}>{cpf}</Text>
          </View>

          <View style={[styles.dataRow, styles.lastRow]}>
            <Text style={styles.label}>E-mail</Text>

            <Text style={styles.value}>{email}</Text>
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Endereço de entrega</Text>

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() =>
                navigation.navigate("RegisterAddressData", {
                  fullName,
                  cpf,
                  email,
                  editMode: true,
                  initialAddress: {
                    cep,
                    city,
                    state,
                    street,
                    number,
                    neighborhood,
                    complement,
                  },
                })
              }
            >
              <Text style={styles.editText}>Editar</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.dataRow}>
            <Text style={styles.label}>CEP</Text>

            <Text style={styles.value}>{cep}</Text>
          </View>

          <View style={styles.dataRow}>
            <Text style={styles.label}>Endereço</Text>

            <Text style={styles.value}>{formattedAddress}</Text>
          </View>

          <View style={styles.dataRow}>
            <Text style={styles.label}>Bairro</Text>

            <Text style={styles.value}>{neighborhood}</Text>
          </View>

          <View style={[styles.dataRow, styles.lastRow]}>
            <Text style={styles.label}>Cidade</Text>

            <Text style={styles.value}>
              {city} - {state}
            </Text>
          </View>
        </View>

        <View style={styles.termsContainer}>
          <View style={styles.checkCircle}>
            <Feather name="check" size={11} color="#FFFFFF" />
          </View>

          <Text style={styles.termsText}>
            Ao continuar, você aceita os <Text style={styles.link}>Termos</Text>{" "}
            e <Text style={styles.link}>Política de Privacidade</Text>.
          </Text>
        </View>
      </ScrollView>

      <ScreenFooter horizontalPadding={20}>
        {register.errorMessage ? (
          <Text style={styles.error_text}>{register.errorMessage}</Text>
        ) : null}

        <PrimaryButton
          label={
            register.isSubmitting ? "Finalizando..." : "Finalizar cadastro"
          }
          onPress={handleFinish}
          disabled={register.isSubmitting}
        />
      </ScreenFooter>
    </View>
  );
}
