import { colors, radius, spacing } from "@/Shared/Styles/commonStyles";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "flex-start",
    gap: spacing.lg,
    marginTop: spacing.lg,
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  tab: {
    alignItems: "stretch",
    gap: 10,
    paddingTop: spacing.sm,
    marginBottom: -1,
  },
  label_row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.text,
  },
  label_active: {
    fontWeight: "700",
  },
  tab_pressed: {
    opacity: 0.6,
  },
  count: {
    fontSize: 13,
    color: colors.textMuted,
  },
  indicator: {
    height: 2,
    borderRadius: radius.full,
    backgroundColor: "transparent",
  },
  indicator_active: {
    backgroundColor: colors.primary,
  },
});
