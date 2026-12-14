import { View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { SafeAreaView } from "react-native-safe-area-context";

import MessageSection from "@/components/chat/MessageSection";
import ChatBottom from "@/components/chat/ChatBottom";
import ChatTop from "@/components/chat/ChatTop";

export default function ChatRoom() {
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
                    <MessageSection />
                    <ChatBottom />
                </View>
            </KeyboardAwareScrollView>
        </SafeAreaView>
    );
}