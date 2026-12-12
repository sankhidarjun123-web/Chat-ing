import { View, Text } from "react-native";
import { useTheme } from "../../theme/ThemeProvider";
import Input from "../commons/Input";
import { useState } from "react";




const TopSearch = () => {

    const { theme } = useTheme();
    const [searchQuery, setSearchQuery] = useState("");

    return <View className="flex w-full items-center p-2 gap-2" style={{ backgroundColor: theme.surface, borderBottomColor: theme.border, borderBottomWidth: 1 }}>

        {/*Title and top*/}
        <View className="flex flex-row w-full items-center">
            <Text className="text-3xl p-2 font-bold" style={{ color: theme.accent }}>ChatIng</Text>
        </View>

        {/*Search bar*/}
        <View className="flex items-center justify-center w-full">
            <Input placeholder="Search for a chat..."
                onChangeText={setSearchQuery}
                value={searchQuery}
                componentStyle={{
                    borderRadius: 50,
                    borderColor: "transparent",
                    backgroundColor: theme.surfaceSecondary
                }}
            />
        </View>
    </View>
}


export default TopSearch;