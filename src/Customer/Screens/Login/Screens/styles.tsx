import { StyleSheet } from "react-native";
import {
  colors,
  radius,
  spacing,
} from "../../../../Shared/Styles/commonStyles";

export const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 24,
    paddingTop: 125,
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    color: colors.text,
    marginTop: spacing.md,
  },
  subtitle: {
    maxWidth: "70%",
    fontSize: 14,
    color: colors.textMuted,
    marginTop: spacing.sm,
  },
  password_field: {
    marginTop: spacing.md,
  },
  scroll_content: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 96,
  },
  error_text: {
    color: colors.danger,
    fontSize: 12,
    marginTop: 8,
  },
  forgot_password_link: {
    alignSelf: "flex-end",
    marginTop: spacing.sm,
    marginBottom: spacing.xl + spacing.md,
  },
  submit_shadow: {
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: spacing.sm },
    shadowOpacity: 0.25,
    shadowRadius: spacing.md,
    elevation: 6,
  },
  forgot_password_text: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: "600",
  },
  divider_row: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 24,
  },
  divider_line: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  divider_text: {
    marginHorizontal: 16,
    color: colors.textMuted,
    fontSize: 13,
  },
  google_button: {
    height: 54,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  google_icon_placeholder: {
    fontSize: 16,
    fontWeight: "700",
    color: "#4285F4",
  },
  google_button_text: {
    fontSize: 15,
    fontWeight: "500",
    color: colors.text,
  },
  signup_row: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 24,
    flexWrap: "wrap",
  },
  signup_text: {
    color: colors.textMuted,
    fontSize: 13,
  },
  signup_link: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: "500",
  },
  footer: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 20,
    backgroundColor: colors.background,
  },
  client_login_row: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
  },
  client_login_text: {
    color: colors.textMuted,
    fontSize: 12,
  },
  google_icon: {
    width: 20,
    height: 20,
    resizeMode: "contain",
  },
});
