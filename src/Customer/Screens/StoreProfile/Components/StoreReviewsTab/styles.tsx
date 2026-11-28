import { colors, radius, spacing } from "@/Shared/Styles/commonStyles";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.md,
    gap: 12,
  },
  summary_card: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.card,
  },
  summary_score: {
    alignItems: "center",
    gap: spacing.xs,
    paddingRight: spacing.md,
    borderRightWidth: StyleSheet.hairlineWidth,
    borderRightColor: colors.border,
  },
  summary_rating: {
    fontSize: 36,
    fontWeight: "700",
    color: colors.text,
  },
  summary_total: {
    fontSize: 12,
    color: colors.textMuted,
  },
  distribution: {
    flex: 1,
    gap: 6,
  },
  distribution_row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  distribution_stars: {
    width: 22,
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  distribution_label: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.text,
  },
  bar_track: {
    flex: 1,
    height: 6,
    borderRadius: radius.full,
    overflow: "hidden",
    backgroundColor: colors.border,
  },
  bar_fill: {
    height: "100%",
    borderRadius: radius.full,
    backgroundColor: colors.warning,
  },
  distribution_percent: {
    width: 32,
    fontSize: 11,
    color: colors.textMuted,
    textAlign: "right",
  },
  review_card: {
    padding: spacing.md,
    gap: 10,
    borderRadius: radius.lg,
    backgroundColor: colors.card,
  },
  review_header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primarySoft,
  },
  avatar_text: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.primary,
  },
  review_author: {
    flex: 1,
    gap: 2,
  },
  review_name: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.text,
  },
  review_time: {
    fontSize: 12,
    color: colors.textMuted,
  },
  review_rating: {
    alignItems: "flex-end",
    gap: 2,
  },
  review_rating_value: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.text,
  },
  review_text: {
    fontSize: 13,
    lineHeight: 19,
    color: colors.textMuted,
  },
  more_button: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: radius.lg,
  },
  more_text: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.primary,
  },
});
