import { colors, radius, spacing } from "@/Shared/Styles/commonStyles";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.md,
    gap: spacing.md,
  },
  card: {
    padding: spacing.md,
    gap: 12,
    borderRadius: radius.lg,
    backgroundColor: colors.card,
  },
  card_header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  card_title: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.text,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textMuted,
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    backgroundColor: colors.primarySoft,
  },
  tag_text: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.4,
    color: colors.primary,
  },
  status_badge: {
    paddingHorizontal: 10,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  status_badge_open: {
    backgroundColor: colors.successSoft,
  },
  status_badge_closed: {
    backgroundColor: colors.dangerSoft,
  },
  status_text: {
    fontSize: 11,
    fontWeight: "700",
  },
  status_text_open: {
    color: colors.success,
  },
  status_text_closed: {
    color: colors.danger,
  },
  hours_row: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.md,
  },
  hours_day: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.text,
  },
  hours_value: {
    flex: 1,
    fontSize: 13,
    color: colors.textMuted,
    textAlign: "right",
  },
  preparation: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    padding: 12,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
  },
  preparation_text: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.primary,
  },
});
