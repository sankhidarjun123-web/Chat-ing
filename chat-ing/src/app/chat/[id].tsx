import { SafeAreaView } from "react-native-safe-area-context"
import { View } from "react-native"
import MessageSection from "@/components/chat/MessageSection"
import ChatBottom from "@/components/chat/ChatBottom"
import ChatTop from "@/components/chat/ChatTop"



export default function ChatRoom() {


    return <SafeAreaView className="flex-1">
        <View className="flex-1">
            <ChatTop />
            <MessageSection />
            <ChatBottom />
        </View>
    </SafeAreaView>
}