import { useState } from "react";
import { Pressable, StyleProp, StyleSheet, ViewStyle } from "react-native";
import { PressableProps } from "react-native/Libraries/Components/Pressable/Pressable";
import { ThemedText } from "../themed-text";
import { ThemedView } from "../themed-view";

type TTouchPadProps = {
  playerName: string;
  containerStyle?: StyleProp<ViewStyle>;
} & PressableProps;

export function TouchPad({
  containerStyle,
  playerName,
  onPressIn,
  onPressOut,
  ...rest
}: TTouchPadProps) {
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
    <Pressable
      style={[
        style.container,
        containerStyle,
        isPressed ? style.isPressed : null,
      ]}
      onPressIn={(e) => {
        onPress();
        if (onPressIn instanceof Function) {
          onPressIn(e);
        }
      }}
      onPressOut={(e) => {
        onLift();
        onPress();
        if (onPressOut instanceof Function) {
          onPressOut(e);
        }
      }}
      {...rest}
    >
      <ThemedView>
        <ThemedText type="title">{playerName}</ThemedText>
      </ThemedView>
    </Pressable>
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
