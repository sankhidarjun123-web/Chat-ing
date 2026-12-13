import { View } from "react-native";
import { useTheme } from "@/theme/ThemeProvider";



const MessageSection = () => {

    const { theme } = useTheme();
    return <View className="flex-1" style={{
        backgroundColor: theme.background
    }}>

    </View>
}


export default MessageSection;