import { useEffect, useState } from "react";
import { StyleProp, StyleSheet, Text, View, ViewStyle } from "react-native";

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
    const timer = setTimeout(() => {
      setCountDownNumber((countDown) => countDown - 1);
    }, 1000);
    if (countDownNumber < 1) {
      onCountDownFinish();
      return () => {
        clearTimeout(timer);
      };
    }
    return () => {
      clearTimeout(timer);
    };
  }, [countDownNumber]);
  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={[countDownNumber === 0 ? styles.startBox : styles.textBox]}>
        {countDownNumber === 0 ? "Game Starting.." : countDownNumber.toString()}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // height: 100,
    justifyContent: "flex-end",
    alignItems: "center",
    padding: 10,
    borderCurve: "continuous",
    borderRadius: 20,
    backgroundColor: "#234C6A",
  },
  textBox: {
    // textAlign: "center",
    paddingHorizontal: 20,
    fontSize: 100,
  },
  startBox: {
    fontSize: 50,
    // paddingBottom: 30,
  },
});
