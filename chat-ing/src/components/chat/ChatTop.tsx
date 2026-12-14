import { View, Text, Image, Pressable } from "react-native";
import { useTheme } from "@/theme/ThemeProvider";
import Back from "../commons/Back";
import { EllipsisVertical } from "lucide-react-native";



const ChatTop = () => {

    const { theme } = useTheme();

    return <View className="w-full h-20 p-3 flex flex-row gap-5 items-center" style={{
        backgroundColor: theme.surface
    }}>
        <Back />

        <Image source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }}
        style={{
            aspectRatio: "1/1",
            borderRadius: 50,
            height: "100%"
        }} />

        <View className="flex gap-2 h-full justify-start font-bold text-lg">
            <Text style={{
                color: theme.textPrimary
            }}>Arjun Sankhi</Text>

            <Text style={{
                color: theme.textSecondary
            }}>Online</Text>
        </View>


        <Pressable className="pl-40">
            <EllipsisVertical size={20} color={theme.textPrimary} />
        </Pressable>
    </View>
}


export default ChatTop;