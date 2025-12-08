import { AudioSource, useAudioPlayer } from "expo-audio";
import { useEffect } from "react";
import {
  Image,
  ImageSourcePropType,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from "react-native";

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
    <View style={[styles.imageContainer, containerStyle]}>
      <Image
        style={[styles.img]}
        source={imageSource}
        resizeMode="contain"
      ></Image>
    </View>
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
