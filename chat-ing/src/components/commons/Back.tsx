import { Pressable } from "react-native";
import { useRouter } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import { useTheme } from "@/theme/ThemeProvider";



const Back = () => {

    const router = useRouter();
    const { theme } = useTheme();

    return <Pressable onPress={() => router.back()}>
        <ArrowLeft size={24} color={theme.textSecondary} />
    </Pressable>
} 

export default Back;