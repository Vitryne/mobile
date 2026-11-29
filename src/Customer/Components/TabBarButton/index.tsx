import type { BottomTabBarButtonProps } from "@react-navigation/bottom-tabs";
import { Pressable } from "react-native";

export function TabBarButton({
  children,
  style,
  onPress,
  onLongPress,
  testID,
  role,
  "aria-label": ariaLabel,
  "aria-selected": ariaSelected,
  accessibilityLargeContentTitle,
  accessibilityShowsLargeContentViewer,
}: BottomTabBarButtonProps) {
  return (
    <Pressable
      style={style}
      onPress={onPress}
      onLongPress={onLongPress}
      testID={testID}
      role={role}
      aria-label={ariaLabel}
      aria-selected={ariaSelected}
      accessibilityLargeContentTitle={accessibilityLargeContentTitle}
      accessibilityShowsLargeContentViewer={
        accessibilityShowsLargeContentViewer
      }
    >
      {children}
    </Pressable>
  );
}
