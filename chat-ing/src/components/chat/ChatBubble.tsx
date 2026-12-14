import { View, Text } from "react-native";
import { useTheme } from "@/theme/ThemeProvider";

const ChatBubble = ({ personal = false, message }: { personal?: boolean, message: string }) => {


    const { theme } = useTheme();

    return <View className="w-full p-5 flex flex-row items-center">
        <View className="rounded-xl p-3 rounded-bl-none" style={{
            backgroundColor: theme.messageReceived
        }}>
            <Text className="w-full">
                {message}
            </Text>
        </View>
    </View>
}


export default ChatBubble;