import { View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import MessageSection from "@/components/chat/MessageSection";
import ChatBottom from "@/components/chat/ChatBottom";
import ChatTop from "@/components/chat/ChatTop";

export default function ChatRoom() {

    const [messages, setMessages] = useState([
        { id: "9", message: "See you tomorrow!", user: "You" },
        {
            id: "8",
            message: "Sure, take care! It was really nice talking to you today. We should definitely catch up again soon. By the way, I have been working on my new project lately, and there are so many interesting features I want to add. I'll tell you all about it when we meet tomorrow. Have a wonderful evening! 😊",
            user: "Someone"
        },
        { id: "7", message: "Are we meeting tomorrow?", user: "You" },
        { id: "6", message: "Yes, absolutely.", user: "Someone" },
        { id: "5", message: "I've been working on the app.", user: "Someone" },
        { id: "4", message: "That's great! How is it going?", user: "You" },
        { id: "3", message: "Hey Arjun, what's up?", user: "You" },
        { id: "2", message: "Hey! How are you?", user: "Someone" },
        { id: "1", message: "Hello 👋", user: "Someone" }
    ]);


    return (
        <SafeAreaView className="flex-1">
            <KeyboardAwareScrollView
                style={{ flex: 1 }}
                contentContainerStyle={{ flex: 1 }}
                scrollEnabled={false}
                enableOnAndroid
                enableAutomaticScroll
                extraScrollHeight={210}
                keyboardShouldPersistTaps="handled"
            >
                <View className="flex-1">
                    <ChatTop />
                    <MessageSection messages={messages} />
                    <ChatBottom messages={messages} setMessages={setMessages} />
                </View>
            </KeyboardAwareScrollView>
        </SafeAreaView>
    );
}