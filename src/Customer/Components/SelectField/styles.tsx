import { StyleSheet } from "react-native";
import { colors, radius, spacing } from "../../../Shared/Styles/commonStyles";

export const OPTION_HEIGHT = 52;

export const styles = StyleSheet.create({
  value: {
    flex: 1,
    fontSize: 15,
    color: colors.text,
  },
  placeholder: {
    color: colors.description,
  },
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
  },
  sheet: {
    maxHeight: "60%",
    backgroundColor: colors.card,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    paddingTop: spacing.sm,
  },
  handle: {
    alignSelf: "center",
    width: 40,
    height: 4,
    borderRadius: radius.full,
    backgroundColor: colors.border,
    marginBottom: spacing.md,
  },
  sheet_title: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },
  option: {
    height: OPTION_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  option_pressed: {
    backgroundColor: colors.background,
  },
  option_selected: {
    backgroundColor: colors.primarySoft,
  },
  option_label: {
    flex: 1,
    fontSize: 15,
    fontWeight: "700",
    color: colors.text,
  },
  option_label_selected: {
    color: colors.primary,
  },
  option_description: {
    fontWeight: "400",
    color: colors.textMuted,
  },
});
