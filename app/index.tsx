import { Button, StyleSheet } from "react-native";

import { ThemedTextInput } from "@/components/themed-input";
import { ThemedView } from "@/components/themed-view";
import { useCallback, useState } from "react";

export default function HomeScreen() {
  const [player1, setPlayer1] = useState<string>();
  const [player2, setPlayer2] = useState<string>();
  const [player3, setPlayer3] = useState<string>();
  const [player4, setPlayer4] = useState<string>();
  const sendGameDetail = useCallback(() => {
    console.log({ player1, player2, player3, player4 });
  }, [player1, player2, player3, player4]);
  const navigate = () => {
    // router.push("/StartScreen");
    sendGameDetail();
  };

  return (
    <ThemedView style={[styles.mainContainer]}>
      <ThemedTextInput
        style={[styles.input]}
        placeholder="Enter Name of Player 1"
        value={player1}
        onChangeText={setPlayer1}
      ></ThemedTextInput>
      <ThemedTextInput
        style={[styles.input]}
        placeholder="Enter Name of Player 2"
        value={player2}
        onChangeText={setPlayer2}
      ></ThemedTextInput>
      <ThemedTextInput
        style={[styles.input]}
        placeholder="Enter Name of Player 3"
        value={player3}
        onChangeText={setPlayer3}
      ></ThemedTextInput>
      <ThemedTextInput
        style={[styles.input]}
        placeholder="Enter Name of Player 4"
        value={player4}
        onChangeText={setPlayer4}
      ></ThemedTextInput>
      <Button title="Start Game" onPress={navigate}></Button>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    position: "relative",
  },
  input: {
    width: "100%",
    height: 20,
    paddingBlock: 5,
  },
});
