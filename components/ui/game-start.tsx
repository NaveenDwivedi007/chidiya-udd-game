import { useEffect, useState } from "react";
import { StyleProp, StyleSheet, ViewStyle } from "react-native";
import { ThemedText } from "../themed-text";
import { ThemedView } from "../themed-view";

type TImageProps = {
  containerStyle?: StyleProp<ViewStyle>;
  countDownStartFrom: number;
  onCountDownFinish?: () => void;
};

export function TimerContainer(
  {
    containerStyle,
    countDownStartFrom,
    onCountDownFinish = () => {},
  }: TImageProps = { countDownStartFrom: 5, onCountDownFinish: () => {} }
) {
  const [countDownNumber, setCountDownNumber] = useState(countDownStartFrom);
  useEffect(() => {
    if (countDownNumber < 1) {
      onCountDownFinish();
      return;
    }
    const timer = setTimeout(() => {
      setCountDownNumber((countDown) => countDown - 1);
    }, 1000);
    return () => {
      clearTimeout(timer);
    };
  }, [countDownNumber]);
  return (
    <ThemedView style={[styles.container, containerStyle]}>
      <ThemedText
        type="title"
        style={[countDownNumber === 0 ? styles.startBox : styles.textBox]}
      >
        {countDownNumber === 0 ? "Game Starting.." : countDownNumber}
      </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: 100,
    justifyContent: "flex-end",
    alignItems: "center",
    padding: 10,
    borderCurve: "continuous",
    borderRadius: 20,
  },
  textBox: {
    textAlign: "center",
    fontSize: 100,
    display: "contents",
  },
  startBox: {
    fontSize: 50,
    paddingBottom: 30,
  },
});
