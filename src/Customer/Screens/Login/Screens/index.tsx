import { Feather } from "@expo/vector-icons";
import type { CompositeNavigationProp } from "@react-navigation/native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useRef } from "react";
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
import { PrimaryButton } from "../../../../Shared/Components/PrimaryButton";
import { colors, commonStyles } from "../../../../Shared/Styles/commonStyles";
import { AppStackParamList } from "../../../../Shared/Types/navigation";

import Logo from "../../../../../assets/Images/logo.svg";
import { FormInput } from "../../../Components/FormInput";
import { useCustomerSession } from "../../../Context/customerSessionContext";
import { useLogin } from "../../../Hooks/loginForm";
import type { CustomerStackParamList } from "../../../Types/navigation";
import { styles } from "./styles";

type LoginNavigationProp = CompositeNavigationProp<
  NativeStackNavigationProp<CustomerStackParamList, "Login">,
  NativeStackNavigationProp<AppStackParamList>
>;

export function Login() {
  const form = useLogin();
  const navigation = useNavigation<LoginNavigationProp>();
  const { loginCustomer } = useCustomerSession();

  const scrollViewRef = useRef<ScrollViewInstance>(null);
  const emailRef = useRef<TextInputInstance>(null);
  const passwordRef = useRef<TextInputInstance>(null);

  async function handleLogin() {
    Keyboard.dismiss();

    if (!form.isFormValid || form.isSubmitting) return;

    const success = await form.handleSubmit();

    if (success) {
      loginCustomer(form.email);

      navigation.navigate("CustomerStack", {
        screen: "MainTabs",
        params: { screen: "Home" },
      });
    }
  }

  function handleGoogleLogin() {}

  function handleGoToRegister() {
    navigation.navigate("RegisterPersonalData");
  }

  function handleGoToDelivery() {
    navigation.navigate("DeliveryStack", {
      screen: "Login",
    });
  }

  return (
    <View style={commonStyles.screen}>
      <View style={styles.header}>
        <Logo width={159} height={28} color={colors.text} />

        <Text style={styles.title}>Olá, de novo.</Text>

        <Text style={styles.subtitle}>
          Sentimos sua falta. Precisando de um look novo?
        </Text>
      </View>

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
          <FormInput
            ref={emailRef}
            label="E-mail"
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

          <View style={styles.password_field}>
            <FormInput
              ref={passwordRef}
              label="Senha"
              isPassword
              placeholder="Digite sua senha"
              value={form.password}
              onChangeText={form.setPassword}
              isValid={form.isPasswordValid}
              returnKeyType="done"
              blurOnSubmit={false}
              onSubmitEditing={handleLogin}
            />
          </View>

          {form.errorMessage ? (
            <Text style={styles.error_text}>{form.errorMessage}</Text>
          ) : null}

          <TouchableOpacity style={styles.forgot_password_link}>
            <Text style={styles.forgot_password_text}>Esqueci minha senha</Text>
          </TouchableOpacity>

          <PrimaryButton
            label={form.isSubmitting ? "Entrando..." : "Entrar"}
            onPress={handleLogin}
            disabled={!form.isFormValid || form.isSubmitting}
            style={
              form.isFormValid && !form.isSubmitting
                ? styles.submit_shadow
                : undefined
            }
          />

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
              source={require("../../../../../assets/Images/google.png")}
              style={styles.google_icon}
            />

            <Text style={styles.google_button_text}>Entrar com o Google</Text>
          </TouchableOpacity>

          <View style={styles.signup_row}>
            <Text style={styles.signup_text}>Novo por aqui? </Text>

            <TouchableOpacity onPress={handleGoToRegister}>
              <Text style={styles.signup_link}>Criar conta</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <View style={styles.footer}>
        <TouchableOpacity
          onPress={handleGoToDelivery}
          style={styles.client_login_row}
        >
          <Feather name="truck" size={14} color={colors.textMuted} />

          <Text style={styles.client_login_text}>Entrar como entregador</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
