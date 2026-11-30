import { colors } from "@/Shared/Styles/commonStyles";
import { Feather } from "@expo/vector-icons";
import { useState, type Ref } from "react";
import {
  Text,
  TextInput,
  TextInputInstance,
  TextInputProps,
  TouchableOpacity,
  View,
} from "react-native";
import { styles } from "./styles";

type FormInputProps = TextInputProps & {
  ref?: Ref<TextInputInstance>;
  label: string;
  required?: boolean;
  isValid?: boolean;
  helperText?: string;
  isPassword?: boolean;
};

export function FormInput({
  label,
  required = false,
  isValid = false,
  helperText,
  isPassword = false,
  ...rest
}: FormInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [isHidden, setIsHidden] = useState(true);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {label}
        {required && <Text style={styles.required}> *</Text>}
      </Text>

      <View
        style={[
          styles.input_wrapper,
          isFocused && styles.input_wrapper_focused,
          isValid && styles.input_wrapper_valid,
        ]}
      >
        <TextInput
          style={styles.input}
          placeholderTextColor={colors.description}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          secureTextEntry={isPassword && isHidden}
          {...rest}
        />

        {isValid && <Feather name="check" size={18} color={colors.success} />}

        {isPassword && (
          <TouchableOpacity onPress={() => setIsHidden(!isHidden)} hitSlop={8}>
            <Feather
              name={isHidden ? "eye-off" : "eye"}
              size={18}
              color={colors.description}
            />
          </TouchableOpacity>
        )}
      </View>

      {helperText && <Text style={styles.helper_text}>{helperText}</Text>}
    </View>
  );
}
