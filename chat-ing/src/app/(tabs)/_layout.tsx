import { Tabs } from "expo-router";
import { useTheme } from "../../theme/ThemeProvider";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";


export default function TabLayout() {

    const { theme } = useTheme();
    const insets = useSafeAreaInsets();

    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: theme.accent,
                tabBarInactiveTintColor: theme.textSecondary,

                tabBarStyle: {
                    width: "100%",
                    padding: 10,
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "center",
                    gap: 5,
                    backgroundColor: theme.background,
                    borderTopWidth: 1,
                    borderTopColor: theme.border,
                    height: 60 + insets.bottom,
                    paddingBottom: insets.bottom + 5,
                }
            }}>

            <Tabs.Screen
                name="index"
                options={{
                    title: "Chats",
                    tabBarIcon: ({ size }) => (
                        <Ionicons name="chatbubble-outline" size={size} color={theme.accent} />
                    ),
                }}
            />


            <Tabs.Screen
                name="calls"
                options={{
                    title: "Calls",
                    tabBarIcon: ({ size }) => (
                        <Ionicons name="call-outline" size={size} color={theme.accent} />
                    ),
                }}
            />


            <Tabs.Screen
                name="activities"
                options={{
                    title: "Activities",
                    tabBarIcon: ({ size }) => (
                        <Ionicons name="notifications-outline" size={size} color={theme.accent} />
                    ),
                }}
            />


            <Tabs.Screen
                name="profile"
                options={{
                    title: "Profile",
                    tabBarIcon: ({ size }) => (
                        <Ionicons name="person-outline" size={size} color={theme.accent} />
                    ),
                }}
            />

        </Tabs>
    )
}