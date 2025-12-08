import { StyleSheet } from "react-native";

import { HapticTab } from "@/components/haptic-tab";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { router, useLocalSearchParams } from "expo-router";
import { useCallback, useMemo } from "react";

export type TFinalScore = {
  player1: string;
  player1Score: string;
  player2: string;
  player2Score: string;
  player3: string;
  player3Score: string;
  player4: string;
  player4Score: string;
  gameTime: string;
};
export default function StartScreen() {
  const {
    player1,
    player1Score,
    player2,
    player2Score,
    player3,
    player3Score,
    player4,
    player4Score,
    gameTime,
  } = useLocalSearchParams<TFinalScore>();
  const sendGameDetail = useCallback(() => {
    console.log({ player1, player2, player3, player4, gameTime });
    return { player1, player2, player3, player4, gameTime };
  }, [player1, player2, player3, player4, gameTime]);
  const restartGame = useCallback(() => {
    router.push({
      pathname: "/StartScreen",
      params: {
        ...sendGameDetail(),
      },
    });
  }, [player1, player2, player3, player4, gameTime]);
  const gameOutCome = useMemo(() => {
    if (
      player1Score > player2Score ||
      player1Score > player3Score ||
      player1Score > player4Score
    ) {
      return `${player1} is winner`;
    }
    if (
      player2Score > player1Score ||
      player2Score > player3Score ||
      player2Score > player4Score
    ) {
      return `${player2} is winner`;
    }
    if (
      player3Score > player2Score ||
      player3Score > player1Score ||
      player3Score > player4Score
    ) {
      return `${player3} is winner`;
    }
    if (
      player4Score > player2Score ||
      player4Score > player3Score ||
      player4Score > player1Score
    ) {
      return `${player4} is winner`;
    }
    return "Game is Draw";
  }, [
    player1,
    player1Score,
    player2,
    player2Score,
    player3,
    player3Score,
    player4,
    player4Score,
    gameTime,
  ]);
  const goToHomeScreen = useCallback(() => {
    router.push({
      pathname: "/",
    });
  }, [player1, player2, player3, player4, gameTime]);
  return (
    <ThemedView style={styles.mainContainer}>
      <ThemedText>{gameOutCome}</ThemedText>
      {/* score card goes here */}
      <HapticTab onPress={restartGame}>
        <ThemedText>Restart Game</ThemedText>
      </HapticTab>
      <HapticTab onPress={goToHomeScreen}>
        <ThemedText>Home</ThemedText>
      </HapticTab>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    position: "relative",
  },
});
