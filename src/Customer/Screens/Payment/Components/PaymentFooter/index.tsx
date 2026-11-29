import { View } from "react-native";
import { PrimaryButton } from "../../../../../Shared/Components/PrimaryButton";
import type { PaymentFooterProps } from "../../../..//Types/payment";
import { styles } from "./styles";

export default function PaymentFooter({
  onConfirm,
  isLoading = false,
  disabled = false,
}: PaymentFooterProps) {
  return (
    <View style={styles.container}>
      <PrimaryButton
        label="Confirmar compra"
        onPress={onConfirm}
        loading={isLoading}
        disabled={disabled}
        icon="check"
      />
    </View>
  );
}
