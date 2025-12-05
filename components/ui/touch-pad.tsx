import { StyleProp, StyleSheet, ViewStyle } from "react-native";
import { ThemedText } from "../themed-text";
import { ThemedView } from "../themed-view";

export function TouchPad({
  containerStyle,
}: {
  containerStyle?: StyleProp<ViewStyle>;
}) {
  const onPress = () => {
    console.log("I am Pressed");
  };
  const onLift = () => {
    console.log("I am Lift");
  };
  return (
    <ThemedView
      style={[style.container, containerStyle]}
      onPointerUp={onLift}
      onPointerDown={onPress}
    >
      <ThemedText type="title">1</ThemedText>
    </ThemedView>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    height: "100%",
    width: "100%",
    backgroundColor: "red",
    borderCurve: "circular",
    borderRadius: 10,
  },
});
