import { colors, radius, spacing } from "@/Shared/Styles/commonStyles";
import { StyleSheet } from "react-native";

const CARD_PADDING = spacing.md;
const LOGO_SIZE = 56;
const LOGO_OVERFLOW = Math.round(LOGO_SIZE * 0.4);

export const styles = StyleSheet.create({
  banner: {
    height: 200,
    backgroundColor: colors.primarySoft,
  },
  banner_image: {
    width: "100%",
    height: "100%",
  },
  actions: {
    position: "absolute",
    left: spacing.md,
    right: spacing.md,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  card: {
    marginTop: -spacing.xl - spacing.md,
    marginHorizontal: spacing.md,
    padding: CARD_PADDING,
    gap: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
    zIndex: 1,
  },
  card_top: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  logo: {
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    marginTop: -(CARD_PADDING + LOGO_OVERFLOW),
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: colors.white,
    backgroundColor: colors.white,
  },
  logo_placeholder: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primarySoft,
  },
  logo_initials: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.primary,
  },
  info: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
  },
  category: {
    fontSize: 13,
    color: colors.textMuted,
  },
  status_badge: {
    alignSelf: "flex-start",
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.full,
  },
  status_badge_open: {
    backgroundColor: colors.successSoft,
  },
  status_badge_closed: {
    backgroundColor: colors.dangerSoft,
  },
  status_text: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.4,
  },
  status_text_open: {
    color: colors.success,
  },
  status_text_closed: {
    color: colors.danger,
  },
  indicators: {
    flexDirection: "row",
    paddingTop: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  indicator: {
    flex: 1,
    alignItems: "center",
    gap: 2,
  },
  indicator_value_row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  indicator_value: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.text,
  },
  indicator_label: {
    fontSize: 11,
    color: colors.textMuted,
  },
});
