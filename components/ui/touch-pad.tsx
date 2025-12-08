import { useState } from "react";
import { StyleProp, StyleSheet, ViewStyle } from "react-native";
import { ThemedText } from "../themed-text";
import { ThemedView } from "../themed-view";

type TTouchPadProps = {
  playerName: string;
  containerStyle?: StyleProp<ViewStyle>;
};

export function TouchPad({ containerStyle, playerName }: TTouchPadProps) {
  const [isPressed, setIsPress] = useState(false);
  const onPress = () => {
    console.log("I am Pressed");
    setIsPress(true);
  };
  const onLift = () => {
    console.log("I am Lift");
    setIsPress(false);
  };
  return (
    <ThemedView
      style={[
        style.container,
        containerStyle,
        isPressed ? style.isPressed : null,
      ]}
      onPointerUp={onLift}
      onPointerDown={onPress}
    >
      <ThemedText type="title">{playerName}</ThemedText>
    </ThemedView>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    height: "100%",
    width: "100%",
    borderCurve: "circular",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  isPressed: {
    opacity: 0.4,
  },
});
