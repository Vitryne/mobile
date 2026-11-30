import { commonStyles } from "@/Shared/Styles/commonStyles";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useEffect, useRef, useState } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ScrollViewInstance,
  Text,
  TextInputInstance,
  View,
} from "react-native";
import { FormInput } from "../../../../Components/FormInput";
import { SelectField } from "../../../../Components/SelectField";
import { BRAZIL_STATES } from "../../../../Data/brazilStates";
import { useAddressForm } from "../../../../Hooks/addressForm";
import { CustomerStackParamList } from "../../../../Types/navigation";
import { PrimaryButton } from "@/Shared/Components/PrimaryButton";
import { ScreenFooter } from "@/Shared/Components/ScreenFooter";
import { ScreenHeader } from "@/Shared/Components/ScreenHeader";
import { StepIndicator } from "@/Shared/Components/StepIndicator";
import { styles } from "./styles";

const STATE_OPTIONS = BRAZIL_STATES.map((state) => ({
  value: state.uf,
  label: state.uf,
  description: state.name,
}));

export function RegisterAddressData() {
  const route =
    useRoute<RouteProp<CustomerStackParamList, "RegisterAddressData">>();

  const { fullName, cpf, email, initialAddress, editMode } = route.params;
  const form = useAddressForm(initialAddress);

  const scrollViewRef = useRef<ScrollViewInstance>(null);
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
  const navigation =
    useNavigation<NativeStackNavigationProp<CustomerStackParamList>>();

  const cepRef = useRef<TextInputInstance>(null);
  const cityRef = useRef<TextInputInstance>(null);
  const streetRef = useRef<TextInputInstance>(null);
  const numberRef = useRef<TextInputInstance>(null);
  const neighborhoodRef = useRef<TextInputInstance>(null);
  const complementRef = useRef<TextInputInstance>(null);

  useEffect(() => {
    const showEvent =
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const hideEvent =
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";
    let hideTimeout: ReturnType<typeof setTimeout> | null = null;

    const showSub = Keyboard.addListener(showEvent, () => {
      if (hideTimeout) {
        clearTimeout(hideTimeout);
        hideTimeout = null;
      }
      setIsKeyboardVisible(true);
    });

    const hideSub = Keyboard.addListener(hideEvent, () => {
      hideTimeout = setTimeout(() => {
        setIsKeyboardVisible(false);
        scrollViewRef.current?.scrollTo({ y: 0, animated: true });
      }, 80);
    });

    return () => {
      showSub.remove();
      hideSub.remove();
      if (hideTimeout) clearTimeout(hideTimeout);
    };
  }, []);

  function handleContinue() {
    navigation.navigate("RegisterConfirmData", {
      fullName,
      cpf,
      email,
      cep: form.values.cep,
      city: form.values.city,
      state: form.values.state,
      street: form.values.street,
      number: form.values.number,
      neighborhood: form.values.neighborhood,
      complement: form.values.complement,
    });
  }

  return (
    <View style={styles.container}>
      <ScreenHeader right={<StepIndicator currentStep={3} />} />

      <KeyboardAvoidingView
        style={commonStyles.flex_1}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          ref={scrollViewRef}
          style={commonStyles.flex_1}
          contentContainerStyle={styles.scroll_content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title}>Onde você recebe?</Text>
          <Text style={styles.subtitle}>
            Passo 3 de 4 · Endereço de entrega
          </Text>

          <FormInput
            ref={cepRef}
            label="CEP"
            required
            placeholder="00000-000"
            value={form.values.cep}
            onChangeText={(value) => form.handleChangeField("cep", value)}
            isValid={form.isCepValid}
            keyboardType="numeric"
            maxLength={9}
            returnKeyType="next"
            blurOnSubmit={false}
            onSubmitEditing={() => cityRef.current?.focus()}
          />

          {form.isFetchingCep && (
            <Text style={styles.subtitle}>Buscando endereço...</Text>
          )}

          {form.isCepInvalid && (
            <Text style={[styles.subtitle, { color: "#E33232" }]}>
              CEP não encontrado. Confira e tente novamente.
            </Text>
          )}

          <View style={{ flexDirection: "row", gap: 12 }}>
            <View style={{ flex: 1 }}>
              <FormInput
                ref={cityRef}
                label="Cidade"
                required
                placeholder="Digite sua cidade"
                value={form.values.city}
                onChangeText={(value) => form.handleChangeField("city", value)}
                isValid={form.isCityValid}
                returnKeyType="next"
                blurOnSubmit={false}
                onSubmitEditing={() => streetRef.current?.focus()}
              />
            </View>

            <View style={{ width: 88 }}>
              <SelectField
                label="UF"
                required
                placeholder="UF"
                sheetTitle="Selecione o estado"
                options={STATE_OPTIONS}
                value={form.values.state}
                onChange={(value) => form.handleChangeField("state", value)}
                isValid={form.isStateValid}
              />
            </View>
          </View>

          <FormInput
            ref={streetRef}
            label="Endereço"
            required
            placeholder="Rua ou avenida"
            value={form.values.street}
            onChangeText={(value) => form.handleChangeField("street", value)}
            isValid={form.isStreetValid}
            returnKeyType="next"
            blurOnSubmit={false}
            onSubmitEditing={() => numberRef.current?.focus()}
          />

          <View style={{ flexDirection: "row", gap: 12 }}>
            <View style={{ flex: 1 }}>
              <FormInput
                ref={numberRef}
                label="Número"
                required
                placeholder="123"
                value={form.values.number}
                onChangeText={(value) =>
                  form.handleChangeField("number", value)
                }
                isValid={form.isNumberValid}
                keyboardType="numeric"
                returnKeyType="next"
                blurOnSubmit={false}
                onSubmitEditing={() => neighborhoodRef.current?.focus()}
              />
            </View>

            <View style={{ flex: 1 }}>
              <FormInput
                ref={neighborhoodRef}
                label="Bairro"
                required
                placeholder="Centro, Zona..."
                value={form.values.neighborhood}
                onChangeText={(value) =>
                  form.handleChangeField("neighborhood", value)
                }
                isValid={form.isNeighborhoodValid}
                returnKeyType="next"
                blurOnSubmit={false}
                onSubmitEditing={() => complementRef.current?.focus()}
              />
            </View>
          </View>

          <FormInput
            ref={complementRef}
            label="Complemento"
            placeholder="Casa, Apto, Bloco..."
            value={form.values.complement}
            onChangeText={(value) =>
              form.handleChangeField("complement", value)
            }
            returnKeyType="done"
            onSubmitEditing={() => Keyboard.dismiss()}
          />
        </ScrollView>

        <ScreenFooter horizontalPadding={20}>
          <PrimaryButton
            label={editMode ? "Salvar alterações" : "Continuar"}
            onPress={handleContinue}
            disabled={!form.isFormValid}
          />
        </ScreenFooter>
      </KeyboardAvoidingView>
    </View>
  );
}
