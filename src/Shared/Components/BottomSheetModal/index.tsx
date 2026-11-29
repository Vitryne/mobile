import { useEffect, useState, type ReactNode } from "react";
import {
  Animated,
  Easing,
  Modal,
  Pressable,
  useWindowDimensions,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { styles } from "./styles";

type BottomSheetModalProps = {
  visible: boolean;
  onClose: () => void;
  sheetStyle?: StyleProp<ViewStyle>;
  backdropLabel?: string;
  children: ReactNode;
};

const OPEN_DURATION = 300;
const CLOSE_DURATION = 220;

export function BottomSheetModal({
  visible,
  onClose,
  sheetStyle,
  backdropLabel = "Fechar",
  children,
}: BottomSheetModalProps) {
  const { height } = useWindowDimensions();
  const [progress] = useState(() => new Animated.Value(0));
  const [mounted, setMounted] = useState(visible);
  const [content, setContent] = useState(children);

  if (visible && !mounted) setMounted(true);
  if (visible && content !== children) setContent(children);

  useEffect(() => {
    Animated.timing(progress, {
      toValue: visible ? 1 : 0,
      duration: visible ? OPEN_DURATION : CLOSE_DURATION,
      easing: visible ? Easing.out(Easing.cubic) : Easing.in(Easing.cubic),
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished && !visible) setMounted(false);
    });
  }, [visible, progress]);

  const translateY = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [height, 0],
  });

  return (
    <Modal
      visible={mounted}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        <Animated.View style={[styles.backdrop, { opacity: progress }]}>
          <Pressable
            style={styles.backdrop_button}
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel={backdropLabel}
          />
        </Animated.View>

        <Animated.View style={[sheetStyle, { transform: [{ translateY }] }]}>
          {visible ? children : content}
        </Animated.View>
      </View>
    </Modal>
  );
}
