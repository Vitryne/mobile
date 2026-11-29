import { StyleSheet } from "react-native";
import { SEARCH_AREA_HEIGHT } from "../../../../../Customer/Hooks/useRevealOnScrollUp";
import {
  colors,
  radius,
  spacing,
} from "../../../../../Shared/Styles/commonStyles";

export const SCREEN_PADDING = 22;

const SHADOW_SPACE = spacing.sm + spacing.xs;
export const PRODUCT_GAP = 12;
export const BANNER_GAP = 12;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  body: {
    flex: 1,
    overflow: "hidden",
  },

  scroll: {
    flex: 1,
  },

  scroll_content: {
    paddingTop: SEARCH_AREA_HEIGHT,
    paddingBottom: spacing.lg,
  },

  search_area: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    height: SEARCH_AREA_HEIGHT,
    paddingHorizontal: SCREEN_PADDING,
    paddingTop: 4,
    paddingBottom: 14,
    backgroundColor: colors.background,
  },

  horizontal_list: {
    flexGrow: 0,
  },

  category_list_content: {
    paddingHorizontal: SCREEN_PADDING,
    gap: 10,
  },

  category_item: {
    width: 68,
    alignItems: "center",
    gap: spacing.sm,
  },

  category_ring: {
    width: 68,
    height: 68,
    borderRadius: radius.full,
    borderWidth: 2,
    borderColor: "transparent",
    padding: 3,
  },

  category_ring_selected: {
    borderColor: colors.primary,
  },

  category_image: {
    width: "100%",
    height: "100%",
    borderRadius: radius.full,
    overflow: "hidden",
  },

  category_label: {
    fontSize: 12,
    fontWeight: "500",
    color: colors.textMuted,
  },

  category_label_selected: {
    fontWeight: "700",
    color: colors.text,
  },

  banner_section: {
    marginTop: SCREEN_PADDING,
    paddingHorizontal: SCREEN_PADDING,
    // A lista invade o padding direito pelo tamanho do espaço entre cards
    overflow: "visible",
  },

  banner_card: {
    height: 184,
    borderRadius: 24,
    overflow: "hidden",
  },

  banner_image: {
    borderRadius: 24,
  },

  banner_gradient: {
    flex: 1,
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: spacing.md,
  },

  banner_tag: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radius.full,
    backgroundColor: "rgba(255,255,255,0.92)",
  },

  banner_tag_text: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.6,
    color: colors.text,
  },

  banner_title: {
    fontSize: 26,
    lineHeight: 31,
    fontWeight: "700",
    color: colors.white,
  },

  banner_button: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    height: 34,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
  },

  banner_button_text: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.white,
  },

  // Alinhado ao centro do botão "Ver agora" (34px, a spacing.md do fundo)
  banner_dots: {
    position: "absolute",
    left: SCREEN_PADDING,
    bottom: spacing.md,
    height: 34,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.xs,
  },

  banner_dot: {
    width: 6,
    height: 6,
    borderRadius: radius.full,
    backgroundColor: "rgba(255,255,255,0.5)",
  },

  banner_dot_active: {
    width: 16,
    backgroundColor: colors.white,
  },

  section_header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: SCREEN_PADDING,
    marginTop: spacing.xl,
    marginBottom: 14,
  },

  section_header_spread: {
    justifyContent: "space-between",
  },

  section_header_inline: {
    gap: 20,
  },

  section_title: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
  },

  section_link: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.primary,
  },

  store_list: {
    marginVertical: -SHADOW_SPACE,
  },

  store_list_content: {
    paddingHorizontal: SCREEN_PADDING,
    paddingVertical: SHADOW_SPACE,
    gap: spacing.md,
  },

  stores_feedback: {
    minHeight: 96,
    paddingHorizontal: SCREEN_PADDING,
    gap: spacing.sm,
    alignItems: "flex-start",
    justifyContent: "center",
  },

  products_feedback: {
    paddingHorizontal: SCREEN_PADDING,
    gap: spacing.sm,
    alignItems: "flex-start",
  },

  products_message: {
    fontSize: 13,
    color: colors.textMuted,
  },

  products_message_error: {
    color: colors.danger,
  },

  product_grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: PRODUCT_GAP,
    paddingHorizontal: SCREEN_PADDING,
  },
});
