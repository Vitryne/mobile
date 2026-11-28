import { colors, radius, spacing } from "@/Shared/Styles/commonStyles";
import { StyleSheet } from "react-native";

export const PRODUCT_GAP = 12;

export const styles = StyleSheet.create({
  container: {
    gap: spacing.md,
  },
  chips: {
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },
  chip_selected: {
    borderColor: colors.text,
    backgroundColor: colors.text,
  },
  chip_text: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.text,
  },
  chip_text_selected: {
    color: colors.white,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: PRODUCT_GAP,
    paddingHorizontal: spacing.md,
  },
  feedback: {
    minHeight: 160,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  message: {
    fontSize: 14,
    color: colors.textMuted,
    textAlign: "center",
  },
  message_error: {
    color: colors.danger,
  },
  link: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.primary,
  },
});
