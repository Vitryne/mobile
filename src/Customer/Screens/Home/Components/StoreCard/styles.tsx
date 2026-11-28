import { StyleSheet } from "react-native";
import {
  colors,
  radius,
  spacing,
} from "../../../../../Shared/Styles/commonStyles";

export const styles = StyleSheet.create({
  card: {
    width: 176,
    padding: spacing.sm,
    borderRadius: 20,
    backgroundColor: colors.card,
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },

  image_area: {
    height: 96,
    borderRadius: 14,
    overflow: "hidden",
    backgroundColor: colors.primarySoft,
  },

  image: {
    width: "100%",
    height: "100%",
  },

  image_placeholder: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primarySoft,
  },

  status_badge: {
    position: "absolute",
    top: spacing.sm,
    left: spacing.sm,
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
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 0.4,
  },

  status_text_open: {
    color: colors.success,
  },

  status_text_closed: {
    color: colors.danger,
  },

  name: {
    marginTop: spacing.sm,
    fontSize: 13,
    fontWeight: "700",
    color: colors.text,
  },

  details: {
    marginTop: spacing.xs,
    marginBottom: spacing.xs,
    fontSize: 11,
    color: colors.textMuted,
  },
});
