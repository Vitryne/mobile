import { StyleSheet } from "react-native";
import { colors, radius, spacing } from "../../Styles/commonStyles";

export const styles = StyleSheet.create({
  container: {
    height: 54,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.primary,
  },
  container_disabled: {
    opacity: 0.4,
  },
  label: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "700",
  },
});
