import { View, Text, Image, Pressable } from "react-native";
import { useTheme } from "@/theme/ThemeProvider";
import { useState } from "react";

const ChatBubble = ({
    user,
    message,
    displayInfo = true }: {
        user: string | "You",
        message: string,
        displayInfo?: boolean
    }) => {


    const { theme } = useTheme();
    const [selected, setSelected] = useState(false);

    return <Pressable
    className="w-full"
    onLongPress={() => setSelected(true)}
    onPress={() => setSelected(false)}
    delayLongPress={500}>
        <View
            className={`p-2 w-full flex justify-center
            ${selected && "bg-[var(--surface-secondary)]"} 
    ${user === "You" ? "items-end" : "items-start"}`}
        >


            {/*Message Bubble having the message*/}
            <View
                style={{
                    maxWidth: "95%",
                    padding: 12,
                    borderRadius: 12,
                    borderBottomLeftRadius: user === "You" ? 12 : 0,
                    borderBottomRightRadius: user === "You" ? 0 : 12,
                    backgroundColor: user === "You" ? theme.messageSent
                        : theme.messageReceived,
                    alignSelf: user === "You" ? "flex-end" : "flex-start"
                }}
            >
                <Text
                    style={{
                        color: theme.textPrimary,
                        fontSize: 15,
                    }}
                >
                    {message}
                </Text>
            </View>

            {/*A cute triangle*/}
            <View
                style={{
                    width: 0,
                    height: 0,
                    marginTop: -1,
                    borderTopWidth: 10,
                    borderRightWidth: user === "You" ? 0 : 10,
                    borderLeftWidth: user === "You" ? 10 : 0,
                    borderTopColor: user === "You" ? theme.messageSent : theme.messageReceived,
                    borderRightColor: "transparent",
                    borderBottomColor: "transparent",
                    borderLeftColor: "transparent",
                }}
            />

            {/*Profile Image and name and date of sending time*/}
            {displayInfo && (
                <View className={`flex ${user === "You" ? "items-end" : "items-start"} gap-1`}>
                    <Image source={{ uri: "https://i.pravatar.cc/300?img=12" }}
                        style={{
                            width: 25,
                            height: 25,
                            borderRadius: 50
                        }} />

                    <View className="flex flex-row gap-2">
                        <Text className="text-sm font-bold" style={{
                            color: theme.textPrimary
                        }}>
                            Arjun Sankhi
                        </Text>

                        <Text className="text-sm font-light" style={{
                            color: theme.textSecondary
                        }}>
                            16:42
                        </Text>
                    </View>
                </View>)}
        </View>
    </Pressable>
}


export default ChatBubble;