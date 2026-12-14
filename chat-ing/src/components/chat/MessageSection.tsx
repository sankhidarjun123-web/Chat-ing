import { ScrollView, View } from "react-native";
import { useTheme } from "@/theme/ThemeProvider";
import ChatBubble from "./ChatBubble";


const MessageSection = ({ messages }: { messages: any[] }) => {
    const { theme } = useTheme();
    return (
        <ScrollView
            className="flex-1"
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            style={{
                backgroundColor: theme.background,
                transform: [{ scaleY: -1 }],
            }}
            contentContainerStyle={{
                padding: 20,
                gap: 5,
                flexGrow: 1,
            }}
        >
            {messages.map((item) => (
                <View
                    key={item.id}
                    style={{ transform: [{ scaleY: -1 }] }}
                >
                    <ChatBubble
                        message={item.message}
                        personal={item.personal}
                    />
                </View>
            ))}
        </ScrollView>
    );
};



export default MessageSection;