import type { ReactNode } from "react";
import { View, type StyleProp, type ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { spacing } from "../../Styles/commonStyles";
import { styles } from "./styles";

type ScreenFooterProps = {
  children: ReactNode;
  horizontalPadding?: number;
  style?: StyleProp<ViewStyle>;
};

export function ScreenFooter({
  children,
  horizontalPadding = spacing.md,
  style,
}: ScreenFooterProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          paddingHorizontal: horizontalPadding,
          paddingBottom: spacing.md + insets.bottom,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}
