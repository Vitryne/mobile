import { StyleSheet } from "react-native";
import {
  colors,
  commonStyles,
  radius,
  spacing,
} from "../../../../Shared/Styles/commonStyles";

const SHADOW_SPACE = spacing.sm + spacing.xs;

export const styles = StyleSheet.create({
  screen: {
    ...commonStyles.screen,
  },

  container: {
    flex: 1,
  },

  scroll: {
    flex: 1,
  },

  scroll_content: {
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
  },

  header: {
    width: "100%",
    maxWidth: 430,
    alignSelf: "center",
    paddingHorizontal: 18,
    marginBottom: spacing.lg,
  },

  title: {
    fontSize: 25,
    fontWeight: "700",
    color: colors.text,
  },

  subtitle: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 4,
  },

  section_header: {
    width: "100%",
    maxWidth: 430,
    alignSelf: "center",
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.md,
  },

  section_title: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
  },

  section_hint: {
    fontSize: 11,
    fontWeight: "600",
    color: colors.primary,
  },

  carousel: {
    width: "100%",
    maxWidth: 430,
    alignSelf: "center",
  },

  carousel_list: {
    marginVertical: -SHADOW_SPACE,
  },

  carousel_content: {
    paddingHorizontal: 18,
    paddingVertical: SHADOW_SPACE,
    gap: 12,
  },

  carousel_empty: {
    marginHorizontal: 18,
  },

  pagination: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginTop: spacing.md,
  },

  pagination_dot: {
    width: 6,
    height: 6,
    borderRadius: radius.full,
    backgroundColor: colors.border,
  },

  history_header: {
    width: "100%",
    maxWidth: 430,
    alignSelf: "center",
    paddingHorizontal: 18,
    marginTop: spacing.xl,
    marginBottom: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  filter_button: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
  },

  filter_text: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: "600",
  },

  history_list: {
    width: "100%",
    maxWidth: 430,
    alignSelf: "center",
    paddingHorizontal: 18,
    gap: 10,
  },

  empty_state: {
    minHeight: 110,
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    alignItems: "center",
    justifyContent: "center",
  },

  empty_text: {
    fontSize: 13,
    color: colors.textMuted,
  },

  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },

  message_text: {
    fontSize: 14,
    color: colors.textMuted,
    textAlign: "center",
  },

  retry_button: {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    paddingVertical: 10,
    paddingHorizontal: spacing.lg,
  },

  retry_text: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.white,
  },
});
