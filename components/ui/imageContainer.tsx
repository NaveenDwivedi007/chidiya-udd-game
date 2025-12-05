import { TEST_IMAGE } from "@/constants/image";
import { Image, StyleProp, StyleSheet, ViewStyle } from "react-native";
import { ThemedView } from "../themed-view";

type TImageProps = {
  containerStyle?: StyleProp<ViewStyle>;
};

export function ImageContainer({ containerStyle }: TImageProps) {
  return (
    <ThemedView style={[styles.imageContainer, containerStyle]}>
      <Image
        style={[styles.img]}
        source={TEST_IMAGE}
        resizeMode="contain"
      ></Image>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  imageContainer: {
    flex: 1,
  },
  img: {
    height: 200,
    width: 200,
  },
});
