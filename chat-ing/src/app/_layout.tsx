import { Stack } from "expo-router";
import { ThemeProvider } from "../theme/ThemeProvider";
import "../global.css";
import "@/i18n";
import { useEffect, useState } from "react";
import { View, ActivityIndicator } from "react-native";
import { initializeLanguage } from "@/i18n";


export default function TabLayout() {

  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const initialize = async () => {
      await initializeLanguage();
      setIsReady(true);
    };

    initialize();
  }, []);

  if (!isReady) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator />
      </View>
    );
  }
  return (
    <ThemeProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="authenticate" />
        <Stack.Screen name="profile" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="chat/[id]" />
      </Stack>
    </ThemeProvider>
  );
}
