import { View, Text, Pressable, Alert } from "react-native";
import { useTheme } from "../../theme/ThemeProvider";
import Input from "../commons/Input";
import { useState } from "react";
import { Search, Camera, EllipsisVertical } from "lucide-react-native";
import { useRouter } from "expo-router";
import * as ImagePicker from 'expo-image-picker';
import { useTranslation } from "react-i18next";


const TopSearch = () => {

    const router = useRouter();
    const { t } = useTranslation();
    const { theme } = useTheme();
    const [searchQuery, setSearchQuery] = useState("");

    const openCamera = async () => {
        const permission = await ImagePicker.requestCameraPermissionsAsync();

        if (!permission.granted) {
            Alert.alert('Camera permission is required to take a photo.');
            return;
        }

        const result = await ImagePicker.launchCameraAsync({
            mediaTypes: ['images'],
            quality: 1,
        });

        if (!result.canceled) {
            console.log('Photo URI:', result.assets[0].uri);
        }
    };
    return <View className="flex w-full items-center p-2 gap-2" style={{ backgroundColor: theme.surface, borderBottomColor: theme.border, borderBottomWidth: 1 }}>

        {/*Title and top*/}
        <View className="flex flex-row w-full items-center">
            <Text className="text-3xl p-2 flex items-center justify-center font-bold" style={{ color: theme.accent }}>ChatIng</Text>

            <View className="flex flex-row gap-5 ml-auto items-center">
                <Pressable className="p-2 rounded-full" onPress={openCamera}>
                    <Camera color={theme.textPrimary} size={20} />
                </Pressable>

                <EllipsisVertical color={theme.textPrimary} size={20} />
            </ View>
        </View>

        {/*Search bar*/}
        <View className="flex items-center flex-row w-full">

            <View className="h-12 px-4 py-3" style={{
                width: "auto",
                borderBottomRightRadius: 0,
                borderTopRightRadius: 0,
                borderBottomLeftRadius: 50,
                borderTopLeftRadius: 50,
                borderColor: "transparent",
                backgroundColor: theme.surfaceSecondary,
                display: "flex",
                justifyContent: "center",
                alignItems: "center"
            }}
            >
                <Search color={theme.textSecondary} size={20} />
            </View>

            <Input placeholder={t('tabs.search')}
                onChangeText={setSearchQuery}
                value={searchQuery}
                componentStyle={{
                    flex: 1,
                    width: "auto",
                    borderBottomRightRadius: 50,
                    borderTopRightRadius: 50,
                    borderBottomLeftRadius: 0,
                    borderTopLeftRadius: 0,
                    borderColor: "transparent",
                    backgroundColor: theme.surfaceSecondary,
                    boxShadow: "none"
                }}

                textStyle={{
                    color: theme.textSecondary
                }}
            />

        </View>
    </View>
}


export default TopSearch;