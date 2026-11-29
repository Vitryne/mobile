import { Ionicons } from "@expo/vector-icons";
import { useState, type ComponentProps } from "react";
import { Image, View, type StyleProp, type ViewStyle } from "react-native";
import { colors } from "../../Styles/commonStyles";
import { styles } from "./styles";

type RemoteImageProps = {
  uri?: string | null;
  style?: StyleProp<ViewStyle>;
  fallbackIcon?: ComponentProps<typeof Ionicons>["name"];
  iconSize?: number;
};

export function RemoteImage({
  uri,
  style,
  fallbackIcon = "shirt-outline",
  iconSize = 20,
}: RemoteImageProps) {
  const [failedUri, setFailedUri] = useState<string | null>(null);

  const showImage = !!uri && uri !== failedUri;

  return (
    <View style={[styles.container, style, !showImage && styles.placeholder]}>
      {showImage ? (
        <Image
          source={{ uri }}
          style={styles.image}
          resizeMode="cover"
          onError={() => setFailedUri(uri)}
        />
      ) : (
        <Ionicons name={fallbackIcon} size={iconSize} color={colors.primary} />
      )}
    </View>
  );
}
