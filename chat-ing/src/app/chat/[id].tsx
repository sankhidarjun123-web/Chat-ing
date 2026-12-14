import { Platform, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MessageSection from "@/components/chat/MessageSection";
import ChatBottom from "@/components/chat/ChatBottom";
import ChatTop from "@/components/chat/ChatTop";

export default function ChatRoom() {
    return (
        <SafeAreaView className="flex-1">
            <ChatTop />
            <View className="flex-1">
                <MessageSection />
                <ChatBottom />
            </View>
        </SafeAreaView>
    );
}
