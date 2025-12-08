import { ThemedTextInput } from "@/components/themed-input";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import Slider from "@react-native-community/slider";
import { router } from "expo-router";
import React, { useCallback, useMemo, useState } from "react";
import { Button, StyleSheet } from "react-native";

export default function HomeScreen() {
  const [player1, setPlayer1] = useState<string>();
  const [player2, setPlayer2] = useState<string>();
  const [player3, setPlayer3] = useState<string>();
  const [player4, setPlayer4] = useState<string>();
  const [gameTime, setGameTime] = useState<number>(30);
  const sendGameDetail = useCallback(() => {
    return { player1, player2, player3, player4, gameTime };
  }, [player1, player2, player3, player4, gameTime]);
  const navigate = () => {
    router.push({
      pathname: "/StartScreen",
      params: {
        ...sendGameDetail(),
      },
    });
  };
  const renderGameTime = useMemo(() => {
    return gameTime / 30;
  }, [gameTime]);
  const gameTimeSelectHandler = useCallback(
    (e: any) => {
      console.log({ e });
      setGameTime(() => e * 30);
    },
    [gameTime]
  );

  return (
    <ThemedView style={[styles.mainContainer, styles.center]}>
      <ThemedView style={[styles.inputContainer]}>
        <ThemedText>Player 1 Name:</ThemedText>
        <ThemedTextInput
          style={[styles.input]}
          placeholder="Enter Name of Player 1"
          value={player1}
          onChangeText={setPlayer1}
        ></ThemedTextInput>
      </ThemedView>

      <ThemedView style={[styles.inputContainer]}>
        <ThemedText>Player 2 Name:</ThemedText>
        <ThemedTextInput
          style={[styles.input]}
          placeholder="Enter Name of Player 2"
          value={player2}
          onChangeText={setPlayer2}
        ></ThemedTextInput>
      </ThemedView>

      <ThemedView style={[styles.inputContainer]}>
        <ThemedText>Player 3 Name:</ThemedText>
        <ThemedTextInput
          style={[styles.input]}
          placeholder="Enter Name of Player 3"
          value={player3}
          onChangeText={setPlayer3}
        ></ThemedTextInput>
      </ThemedView>

      <ThemedView style={[styles.inputContainer]}>
        <ThemedText>Player 4 Name:</ThemedText>
        <ThemedTextInput
          style={[styles.input]}
          placeholder="Enter Name of Player 4"
          value={player4}
          onChangeText={setPlayer4}
        ></ThemedTextInput>
      </ThemedView>

      <ThemedText>{gameTime} sec</ThemedText>
      <Slider
        style={{ width: "100%", height: 40 }}
        minimumValue={1}
        maximumValue={4}
        step={1}
        minimumTrackTintColor="#FFFFFF"
        maximumTrackTintColor="#000000"
        onValueChange={gameTimeSelectHandler}
        value={renderGameTime}
      />
      <Button title="Start Game" onPress={navigate}></Button>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    position: "relative",
    gap: 20,
  },
  center: {
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  inputContainer: {
    width: "100%",
    gap: 5,
  },
  input: {
    width: "100%",
    paddingBlock: 5,
    borderWidth: 2,
    borderColor: "currentColor",
    borderRadius: 4,
  },
});
