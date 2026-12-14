import { View, Text, Image } from "react-native";
import { useTheme } from "@/theme/ThemeProvider";

const ChatBubble = ({ personal = false, message }: { personal?: boolean, message: string }) => {


    const { theme } = useTheme();

    return <View className={`w-full flex justify-center ${personal ? "items-end" : "items-start"}`}>


        {/*Message Bubble having the message*/}
        <View
            style={{
                maxWidth: "70%",
                padding: 12,
                borderRadius: 12,
                borderBottomLeftRadius: personal ? 12 : 0,
                borderBottomRightRadius: personal ? 0 : 12,
                backgroundColor: personal
                    ? theme.messageSent
                    : theme.messageReceived,
                alignSelf: personal ? "flex-end" : "flex-start"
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
                borderRightWidth: personal ? 0 : 10,
                borderLeftWidth: personal ? 10 : 0,
                borderTopColor: personal ? theme.messageSent : theme.messageReceived,
                borderRightColor: "transparent",
                borderBottomColor: "transparent",
                borderLeftColor: "transparent",
            }}
        />

        {/*Profile Image and name and date of sending time*/}
        <View className={`flex ${personal ? "items-end" : "items-start"} gap-1`}>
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
        </View>
    </View>
}


export default ChatBubble;