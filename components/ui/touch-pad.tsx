import { useCallback, useState } from "react";
import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from "react-native";
import { PressableProps } from "react-native/Libraries/Components/Pressable/Pressable";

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
  const onPress = useCallback(() => {
    console.log("I am Pressed");
    setIsPress(() => true);
  }, [isPressed]);
  const onLift = useCallback(() => {
    console.log("I am Lift");
    setIsPress(() => false);
  }, [isPressed]);
  return (
    <Pressable
      style={[
        style.container,
        containerStyle,
        isPressed ? style.isPressed : style.isPressedOut,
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
      <View>
        <Text>{playerName}</Text>
      </View>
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
  isPressedOut: {
    opacity: 1,
  },
});
