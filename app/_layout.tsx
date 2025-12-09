import { Stack } from "expo-router";
import "react-native-reanimated";

import { useColorScheme } from "@/hooks/use-color-scheme";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: {
          backgroundColor: "#E3E3E3",
        },
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="StartScreen" />
      <Stack.Screen name="gameOverScreen" />
    </Stack>
  );
}
