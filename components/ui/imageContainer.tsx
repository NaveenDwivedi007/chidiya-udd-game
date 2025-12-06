import { AudioSource, useAudioPlayer } from "expo-audio";
import { useEffect } from "react";
import {
  Image,
  ImageSourcePropType,
  Pressable,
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
    console.log("Play music");
    player.play();
    return;
  }, [audioSource]);
  const play = () => {
    console.log("Play music");
    player.play();
  };
  const pause = () => {
    console.log("Pause music");
    player.pause();
  };

  return (
    <Pressable
      style={[styles.imageContainer, containerStyle]}
      onPressOut={pause}
      onPressIn={play}
    >
      <ThemedView>
        <Image
          style={[styles.img]}
          source={imageSource}
          resizeMode="contain"
        ></Image>
      </ThemedView>
    </Pressable>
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
