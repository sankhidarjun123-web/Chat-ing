import { ScrollView, View } from "react-native";
import { useTheme } from "@/theme/ThemeProvider";
import ChatBubble from "./ChatBubble";



const MessageSection = () => {
    const { theme } = useTheme();

    return (
        <ScrollView
            className="flex-1"
            contentContainerStyle={{
                gap: 5,
                padding: 20,
                flexGrow: 1
            }}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            style={{
                backgroundColor: theme.background
            }}
        >
            {Array.from({ length: 9 }).map((_, i) => (
                <ChatBubble key={i} message="Hello" />
            ))}
        </ScrollView>
    );
};



export default MessageSection;