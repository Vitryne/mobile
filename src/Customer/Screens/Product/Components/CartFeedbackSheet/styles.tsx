import { StyleSheet } from "react-native";
import { colors, radius, spacing } from "@/Shared/Styles/commonStyles";

export const styles = StyleSheet.create({
  sheet: {
    backgroundColor: colors.card,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm + spacing.xs,
    gap: spacing.lg,
  },
  handle: {
    alignSelf: "center",
    width: 40,
    height: spacing.xs,
    borderRadius: radius.full,
    backgroundColor: colors.border,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm + spacing.xs,
  },
  status_icon: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    alignItems: "center",
    justifyContent: "center",
  },
  status_icon_success: {
    backgroundColor: colors.successSoft,
  },
  status_icon_error: {
    backgroundColor: colors.dangerSoft,
  },
  header_text: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: 17,
    fontWeight: "700",
    color: colors.text,
  },
  subtitle: {
    fontSize: 13,
    color: colors.textMuted,
  },
  product: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm + spacing.xs,
    padding: spacing.sm + spacing.xs,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
  },
  product_image: {
    width: 56,
    height: 68,
    borderRadius: radius.sm,
  },
  product_info: {
    flex: 1,
    gap: spacing.xs,
  },
  product_name: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.text,
  },
  product_size: {
    fontSize: 12,
    color: colors.textMuted,
  },
  product_price: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.primary,
  },
  buttons: {
    flexDirection: "row",
    gap: spacing.sm + spacing.xs,
  },
  secondary_button: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  secondary_text: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: "600",
  },
  primary_button: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    paddingVertical: 14,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
  },
  primary_text: {
    color: colors.white,
    fontSize: 14,
    fontWeight: "600",
  },
});
