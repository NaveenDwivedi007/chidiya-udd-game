import { AudioSource, useAudioPlayer } from "expo-audio";
import { useEffect } from "react";
import {
  Image,
  ImageSourcePropType,
  StyleProp,
  StyleSheet,
  ViewStyle,
} from "react-native";
import { ThemedView } from "../themed-view";

type TImageProps = {
  containerStyle?: StyleProp<ViewStyle>;
  imageSource: ImageSourcePropType;
  audioSource: AudioSource;
};

export function ImageContainer({
  containerStyle,
  audioSource,
  imageSource,
}: TImageProps) {
  const player = useAudioPlayer(audioSource);
  useEffect(() => {
    player.play();
    return () => {
      // if (player.playing) {
      //   player.pause();
      //   player.remove();
      // }
    };
  }, [audioSource]);

  return (
    <ThemedView style={[styles.imageContainer, containerStyle]}>
      <Image
        style={[styles.img]}
        source={imageSource}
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
