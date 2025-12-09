import { useCallback, useState } from "react";
import {
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
  ViewStyle,
} from "react-native";

type TTouchPadProps = {
  playerName: string;
  containerStyle?: StyleProp<ViewStyle>;
} & TouchableOpacityProps;

export function TouchPad({
  containerStyle,
  playerName,
  onPressIn,
  onPressOut,
  ...rest
}: TTouchPadProps) {
  const [isPressed, setIsPress] = useState(false);
  const onPress = useCallback(() => {
    setIsPress(() => true);
  }, [isPressed]);
  const onLift = useCallback(() => {
    setIsPress(() => false);
  }, [isPressed]);
  return (
    <TouchableOpacity
      style={[style.container, containerStyle]}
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
    </TouchableOpacity>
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
});
