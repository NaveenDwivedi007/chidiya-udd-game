import { StyleSheet, View } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { TimerContainer } from "@/components/ui/game-start";
import { ImageContainer } from "@/components/ui/imageContainer";
import { TouchPad } from "@/components/ui/touch-pad";
import { ALL_IMAGE_ARRAY, TUddImage } from "@/constants/udd";
import { useLocalSearchParams } from "expo-router";
import { useCallback, useState } from "react";

const imageIds = ALL_IMAGE_ARRAY.map((arr) => arr.id);
export default function StartScreen() {
  const { player1, player2, player3, player4, gameTime } =
    useLocalSearchParams<{
      player1: string;
      player2: string;
      player3: string;
      player4: string;
      gameTime: string;
    }>();
  const [id, setId] = useState<TUddImage["id"] | null>(null);
  const startGame = () => {
    console.log("Game start");
  };
  const RenderImg = useCallback(() => {
    const imageObj = ALL_IMAGE_ARRAY.find((img) => img.id == id);
    if (!imageObj)
      return (
        <TimerContainer
          containerStyle={[styles.imageContainer]}
          countDownStartFrom={5}
          onCountDownFinish={startGame}
        ></TimerContainer>
      );
    return (
      <ImageContainer
        containerStyle={[styles.imageContainer]}
        imageSource={imageObj.imageUrl}
        audioSource={imageObj.sound}
      ></ImageContainer>
    );
  }, [id]);
  return (
    <ThemedView style={styles.mainContainer}>
      <ThemedView style={styles.container}>
        <View style={styles.row}>
          <View style={styles.gridItem}>
            <TouchPad
              containerStyle={[styles.player1]}
              playerName={player1}
            ></TouchPad>
          </View>
          <View style={styles.gridItem}>
            <TouchPad
              containerStyle={[styles.player2]}
              playerName={player2}
            ></TouchPad>
          </View>
        </View>
        <View style={styles.row}>
          <View style={styles.gridItem}>
            <TouchPad
              containerStyle={[styles.player3]}
              playerName={player3}
            ></TouchPad>
          </View>
          <View style={styles.gridItem}>
            <TouchPad
              containerStyle={[styles.player4]}
              playerName={player4}
            ></TouchPad>
          </View>
        </View>
      </ThemedView>
      <RenderImg></RenderImg>
      <ThemedText></ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    position: "relative",
  },
  imageContainer: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: [
      {
        translateX: "-50%",
      },
      {
        translateY: "-50%",
      },
    ],
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  row: {
    flexDirection: "row",
    flex: 1,
    gap: 10,
    marginBottom: 10,
    width: "100%",
  },
  gridItem: {
    width: "50%",
    height: "100%",
    backgroundColor: "#333",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
  },

  player1: {
    backgroundColor: "rgb(134 37 37)",
  },
  player2: {
    backgroundColor: "rgb(150 150 4)",
  },
  player3: {
    backgroundColor: "rgb(40 40 139)",
  },
  player4: {
    backgroundColor: "rgb(26 89 26)",
  },
});
