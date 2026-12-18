import { View, Text, Pressable, Image } from "react-native";
import { useTheme } from "@/theme/ThemeProvider";
import Back from "../commons/Back";
import { EllipsisVertical } from "lucide-react-native";
import DropDown, { type DropDownOption } from "../commons/DropDown";
import { PlusCircle, Settings, CheckCheck } from "lucide-react-native";


const ChatTop = () => {

    const { theme } = useTheme();
    const dropDownOptions: DropDownOption[] = [
        { id: "new-room", name: "New Room", onPress: () => {}, icon: PlusCircle },
        { id: "read-all", name: "Read All", onPress: () => {}, icon: CheckCheck },
        { id: "settings", name: "Settings", onPress: () => {}, icon: Settings }
    ];

    return <View className="w-full h-20 p-3 flex flex-row gap-5 items-center" style={{
        backgroundColor: theme.surface
    }}>
        <Back />

        <Image
            source={{ uri: "https://i.pravatar.cc/150?img=12" }}
            style={{
                height: "100%",
                aspectRatio: 1/1,
                borderRadius: 50
            }}
        />

        <View className="flex gap-2 h-full justify-start font-bold text-lg">
            <Text style={{
                color: theme.textPrimary
            }}>Arjun Sankhi</Text>

            <Text style={{
                color: theme.textSecondary
            }}>Online</Text>
        </View>


        <DropDown dropDownOptions={dropDownOptions} className="ml-36">
            <EllipsisVertical size={20} color={theme.textPrimary} />
        </DropDown>
    </View>
}


export default ChatTop;