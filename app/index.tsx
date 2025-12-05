import { StyleSheet, View } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { ImageContainer } from "@/components/ui/imageContainer";
import { TouchPad } from "@/components/ui/touch-pad";

export default function HomeScreen() {
  return (
    <ThemedView style={styles.mainContainer}>
      <ThemedView style={styles.container}>
        <View style={styles.row}>
          <View style={styles.gridItem}>
            <TouchPad></TouchPad>
          </View>
          <View style={styles.gridItem}>
            <ThemedText type="title">2</ThemedText>
          </View>
        </View>
        <View style={styles.row}>
          <View style={styles.gridItem}>
            <ThemedText type="title">3</ThemedText>
          </View>
          <View style={styles.gridItem}>
            <ThemedText type="title">4</ThemedText>
          </View>
        </View>
      </ThemedView>
      <ImageContainer containerStyle={[styles.imageContainer]}></ImageContainer>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    position: "relative",
  },
  imageContainer: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: [
      {
        translateX: "-50%",
      },
      {
        translateY: "-50%",
      },
    ],
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  row: {
    flexDirection: "row",
    flex: 1,
    gap: 10,
    marginBottom: 10,
    width: "100%",
  },
  gridItem: {
    width: "50%",
    height: "100%",
    backgroundColor: "#333",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
  },
});
