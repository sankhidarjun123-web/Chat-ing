import { Tabs } from "expo-router";
import { View } from "react-native";
import { useTheme } from "../../theme/ThemeProvider";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { useTranslation } from "react-i18next";
import TopSearch from "@/components/chat/TopSearch";
import TabOptions from "@/components/app/TabOptions";
import { defaultUser } from "@/data/images";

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
                            display: "flex",
                            flexDirection: "row",
                            justifyContent: "center",
                            gap: 5,
                            backgroundColor: theme.background,
                            borderTopColor: theme.border,
                            height: 80 + insets.bottom,
                            paddingTop: 6,
                            paddingBottom: insets.bottom,
                            paddingHorizontal: 10,
                        }
                    }}>

                    <Tabs.Screen
                        name="index"
                        options={{
                            title: t('tabs.chats'),
                            tabBarIcon: ({ focused, size }) => (
                                <TabOptions focused={focused} iconName="chatbubble-outline"
                                    size={size} />
                            ),
                        }}
                    />


                    <Tabs.Screen
                        name="calls"
                        options={{
                            title: t('tabs.calls'),
                            tabBarIcon: ({ focused, size }) => (
                                <TabOptions focused={focused} iconName="call-outline"
                                    size={size} />
                            ),
                        }}
                    />


                    <Tabs.Screen
                        name="activities"
                        options={{
                            title: t('tabs.activity'),
                            tabBarIcon: ({ focused, size }) => (
                                <TabOptions focused={focused} iconName="notifications-outline"
                                    size={size} />
                            ),
                        }}
                    />


                    <Tabs.Screen
                        name="profile"
                        options={{
                            title: t('tabs.profile'),
                            tabBarIcon: ({ focused, size }) => (
                                <TabOptions focused={focused} imageSource={defaultUser}
                                    size={size} />
                            ),
                        }}
                    />

                </Tabs>
            </View>
        </SafeAreaView>
    )
}