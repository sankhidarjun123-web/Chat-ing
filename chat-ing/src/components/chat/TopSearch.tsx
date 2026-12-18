import { View, Pressable, Alert } from "react-native";
import { useTheme } from "../../theme/ThemeProvider";
import Input from "../commons/Input";
import { useState } from "react";
import { Search, Camera, EllipsisVertical } from "lucide-react-native";
import { useRouter } from "expo-router";
import * as ImagePicker from 'expo-image-picker';
import { useTranslation } from "react-i18next";
import AppName from "../commons/AppName";
import { ButtonType } from "../commons/Button";
import DropDown, { type DropDownOption } from "../commons/DropDown";
import { PlusCircle, Settings, CheckCheck } from "lucide-react-native";


const TopSearch = () => {

    const router = useRouter();
    const { t } = useTranslation();
    const { theme } = useTheme();
    const [searchQuery, setSearchQuery] = useState("");


    const leftButtons: ButtonType[] = [
        { title: "", icon: Search, onPress: () => { } }
    ];

    const dropDownOptions: DropDownOption[] = [
        { id: "new-room", name: "New Room", onPress: () => { }, icon: PlusCircle },
        { id: "read-all", name: "Read All", onPress: () => { }, icon: CheckCheck },
        { id: "settings", name: "Settings", onPress: () => { }, icon: Settings }
    ];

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
            <AppName />

            <View className="flex flex-row gap-5 ml-auto items-center">
                <Pressable className={`p-2 rounded-full active:bg-[var(--surface-secondary)]`} onPress={openCamera}>
                    <Camera color={theme.textPrimary} size={20} />
                </Pressable>

                <DropDown dropDownOptions={dropDownOptions}>
                    <EllipsisVertical size={20} color={theme.textPrimary} />
                </DropDown>
            </ View>
        </View>

        {/*Search bar*/}
        <View className="flex items-center flex-row w-full">

            <Input placeholder={t('tabs.search')}
                onChangeText={setSearchQuery}
                value={searchQuery}
                componentStyle={{
                    flex: 1,
                    width: "auto",
                    borderRadius: 50,
                    borderColor: "transparent",
                    backgroundColor: theme.surfaceSecondary,
                    boxShadow: "none"
                }}
                leftButtons={leftButtons}
                textStyle={{
                    color: theme.textSecondary
                }}
            />

        </View>
    </View>
}


export default TopSearch;