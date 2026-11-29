import { Feather } from "@expo/vector-icons";
import type { ComponentProps } from "react";
import {
  ActivityIndicator,
  Text,
  TouchableOpacity,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { colors } from "../../Styles/commonStyles";
import { styles } from "./styles";

type PrimaryButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  icon?: ComponentProps<typeof Feather>["name"];
  iconPosition?: "left" | "right";
  style?: StyleProp<ViewStyle>;
};

export function PrimaryButton({
  label,
  onPress,
  disabled = false,
  loading = false,
  icon,
  iconPosition = "left",
  style,
}: PrimaryButtonProps) {
  const isBlocked = disabled || loading;

  const iconElement = icon ? (
    <Feather name={icon} size={18} color={colors.white} />
  ) : null;

  return (
    <TouchableOpacity
      style={[styles.container, disabled && styles.container_disabled, style]}
      onPress={onPress}
      disabled={isBlocked}
      activeOpacity={0.8}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: isBlocked, busy: loading }}
    >
      {loading ? (
        <ActivityIndicator color={colors.white} />
      ) : (
        <>
          {iconPosition === "left" && iconElement}
          <Text style={styles.label}>{label}</Text>
          {iconPosition === "right" && iconElement}
        </>
      )}
    </TouchableOpacity>
  );
}
