import { PrimaryButton } from "@/Shared/Components/PrimaryButton";
import { ScreenFooter } from "@/Shared/Components/ScreenFooter";
import { ScreenHeader } from "@/Shared/Components/ScreenHeader";
import { StepIndicator } from "@/Shared/Components/StepIndicator";
import { commonStyles } from "@/Shared/Styles/commonStyles";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useEffect, useRef, useState } from "react";
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ScrollViewInstance,
  Text,
  TextInputInstance,
  TouchableOpacity,
  View,
} from "react-native";
import { FormInput } from "../../../../Components/FormInput";
import { setRegisterPassword } from "../../../../Hooks/registerDraft";
import { useRegister } from "../../../../Hooks/useRegister";
import { CustomerStackParamList } from "../../../../Types/navigation";
import { PasswordStrength } from "../../Components/PasswordStrength";
import { styles } from "./styles";

export function RegisterPersonalData() {
  const route =
    useRoute<RouteProp<CustomerStackParamList, "RegisterPersonalData">>();

  const editParams = route.params;
  const isEditMode = editParams?.editMode === true;

  const form = useRegister({
    fullName: editParams?.fullName,
    cpf: editParams?.cpf,
    email: editParams?.email,
  });

  const scrollViewRef = useRef<ScrollViewInstance>(null);
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
  const navigation =
    useNavigation<NativeStackNavigationProp<CustomerStackParamList>>();

  const cpfRef = useRef<TextInputInstance>(null);
  const emailRef = useRef<TextInputInstance>(null);
  const passwordRef = useRef<TextInputInstance>(null);
  const confirmPasswordRef = useRef<TextInputInstance>(null);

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

  function handleGoogleLogin() {}

  function handleContinue() {
    if (isEditMode && editParams?.Address) {
      navigation.navigate("RegisterConfirmData", {
        fullName: form.fullName,
        cpf: form.cpf,
        email: form.email,
        ...editParams.Address,
      });
      return;
    }

    setRegisterPassword(form.password);

    navigation.navigate("RegisterAddressData", {
      fullName: form.fullName,
      cpf: form.cpf,
      email: form.email,
    });
  }

  return (
    <View style={styles.container}>
      <ScreenHeader right={<StepIndicator currentStep={1} />} />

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
          <Text style={styles.title}>Vamos criar sua conta.</Text>
          <Text style={styles.subtitle}>Passo 1 de 4 · Dados pessoais</Text>

          <FormInput
            label="Nome Completo"
            required
            placeholder="Digite seu nome completo"
            value={form.fullName}
            onChangeText={form.setFullName}
            isValid={form.isFullNameValid}
            autoCapitalize="words"
            returnKeyType="next"
            blurOnSubmit={false}
            onSubmitEditing={() => cpfRef.current?.focus()}
          />

          <FormInput
            ref={cpfRef}
            label="CPF"
            required
            placeholder="000.000.000-00"
            value={form.cpf}
            onChangeText={form.setCpf}
            isValid={form.isCpfValid}
            keyboardType="numeric"
            returnKeyType="next"
            blurOnSubmit={false}
            onSubmitEditing={() => emailRef.current?.focus()}
          />

          <FormInput
            ref={emailRef}
            label="E-mail"
            required
            placeholder="vitryne@email.com"
            value={form.email}
            onChangeText={form.setEmail}
            isValid={form.isEmailValid}
            keyboardType="email-address"
            autoCapitalize="none"
            returnKeyType="next"
            blurOnSubmit={false}
            onSubmitEditing={() => passwordRef.current?.focus()}
          />

          {!isEditMode && (
            <>
              <FormInput
                ref={passwordRef}
                label="Senha"
                required
                isPassword
                placeholder="Senha"
                value={form.password}
                onChangeText={form.setPassword}
                isValid={form.isPasswordValid}
                returnKeyType="next"
                blurOnSubmit={false}
                onSubmitEditing={() => confirmPasswordRef.current?.focus()}
              />

              <PasswordStrength score={form.passwordScore} />

              <Text style={styles.password_hint}>
                Mínimo 8 caracteres, com 1 número e 1 letra maiúscula.
              </Text>

              <FormInput
                ref={confirmPasswordRef}
                label="Confirmar senha"
                required
                isPassword
                placeholder="Senha"
                value={form.confirmPassword}
                onChangeText={form.setConfirmPassword}
                isValid={form.isConfirmPasswordValid}
                returnKeyType="done"
                onSubmitEditing={() => Keyboard.dismiss()}
              />
            </>
          )}
        </ScrollView>

        <ScreenFooter horizontalPadding={20}>
          <PrimaryButton
            label={isEditMode ? "Salvar alterações" : "Continuar"}
            onPress={handleContinue}
            disabled={
              isEditMode ? !form.isPersonalDataValid : !form.isFormValid
            }
          />

          {!isEditMode && !isKeyboardVisible && (
            <>
              <View style={styles.divider_row}>
                <View style={styles.divider_line} />
                <Text style={styles.divider_text}>ou</Text>
                <View style={styles.divider_line} />
              </View>

              <TouchableOpacity
                style={styles.google_button}
                activeOpacity={0.8}
                onPress={handleGoogleLogin}
              >
                <Image
                  source={require("../../../../../../assets/Images/google.png")}
                  style={styles.google_icon}
                />

                <Text style={styles.google_button_text}>
                  Criar conta com o Google
                </Text>
              </TouchableOpacity>
            </>
          )}
        </ScreenFooter>
      </KeyboardAvoidingView>
    </View>
  );
}
