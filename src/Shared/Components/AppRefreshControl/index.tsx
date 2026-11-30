import { colors } from "@/Shared/Styles/commonStyles";
import { RefreshControl, type RefreshControlProps } from "react-native";

export function AppRefreshControl(props: RefreshControlProps) {
  return (
    <RefreshControl
      {...props}
      colors={[colors.primary]}
      progressBackgroundColor={colors.white}
      tintColor={colors.primary}
    />
  );
}
