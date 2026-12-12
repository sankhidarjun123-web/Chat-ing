import { Tabs } from "expo-router";
import { View } from "react-native";
import { useTheme } from "../../theme/ThemeProvider";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { useTranslation } from "react-i18next";
import TopSearch from "@/components/chat/TopSearch";

export default function TabLayout() {

    const { theme } = useTheme();
    const { t } = useTranslation();
    const insets = useSafeAreaInsets();

    return (
        <SafeAreaView edges={["top", "left", "right"]}
            className="flex-1" style={{ backgroundColor: theme.background }}>
            <View className="flex-1 bg-background">
                <TopSearch />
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
                            borderTopColor: theme.border,
                            height: 60 + insets.bottom,
                            paddingBottom: insets.bottom + 5,
                        }
                    }}>

                    <Tabs.Screen
                        name="index"
                        options={{
                            title: t('tabs.chats'),
                            tabBarIcon: ({ focused, size }) => (
                                <Ionicons name="chatbubble-outline" size={size} color={focused ? theme.accent : theme.textSecondary} />
                            ),
                        }}
                    />


                    <Tabs.Screen
                        name="calls"
                        options={{
                            title: t('tabs.calls'),
                            tabBarIcon: ({ focused, size }) => (
                                <Ionicons name="call-outline" size={size} color={focused ? theme.accent : theme.textSecondary} />
                            ),
                        }}
                    />


                    <Tabs.Screen
                        name="activities"
                        options={{
                            title: t('tabs.activity'),
                            tabBarIcon: ({ focused, size }) => (
                                <Ionicons name="notifications-outline" size={size} color={focused ? theme.accent : theme.textSecondary} />
                            ),
                        }}
                    />


                    <Tabs.Screen
                        name="profile"
                        options={{
                            title: t('tabs.profile'),
                            tabBarIcon: ({ focused, size }) => (
                                <Ionicons name="person-outline" size={size} color={focused ? theme.activeNavigation : theme.textSecondary} />
                            ),
                        }}
                    />

                </Tabs>
            </View>
        </SafeAreaView>
    )
}