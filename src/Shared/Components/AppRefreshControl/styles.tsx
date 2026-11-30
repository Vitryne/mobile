import { StyleSheet } from "react-native";

export const PULL_THRESHOLD = 70;
export const MAX_PULL = 120;
export const PULL_RESISTANCE = 0.5;
export const REFRESHING_HEIGHT = 64;
export const CLICK_BLOCK_DISTANCE = 6;
export const RETURN_TRANSITION = "transform 250ms ease-out";

export const LOGO_WIDTH = 96;
export const LOGO_HEIGHT = Math.round((LOGO_WIDTH * 46) / 261);

export const styles = StyleSheet.create({
  container: {
    position: "relative",
    overflow: "hidden",
  },
  indicator: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  content: {
    flex: 1,
  },
});
