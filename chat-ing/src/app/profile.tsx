import { View, ScrollView, Text, Pressable } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import Button from "@/components/commons/Button";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/theme/ThemeProvider";
import { useState } from "react";
import { User } from "../../types/user";
import CommonTop from "@/components/commons/CommonTop";
import { ArrowBigLeft, ImagePlus } from "lucide-react-native";
import Input from "@/components/commons/Input";
import { Image } from "react-native";
import { pickImage } from "../../utils/images";


export default function ProfileScreen() {

    const { theme } = useTheme();
    const [profileInfo, setProfileInfo] = useState<User>({
        display_name: "",
        profile_image: null,
        date_of_birth: null,
        description: ""
    });

    const pickProfileImage = async () => {

        const image = await pickImage();

        if (image) {
            setProfileInfo({
                ...profileInfo,
                profile_image: image.uri
            });
        }
    }

    return <SafeAreaView className="flex-1"
        style={{
            backgroundColor: theme.background,
        }}>

        <CommonTop />

        <View className="justify-between flex-row items-center w-full py-3 px-5">

            <Button icon={ArrowBigLeft}
                componentStyle={{
                    width: "auto"
                }}
            />

            <Text style={{
                color: theme.primary,
                fontWeight: "bold",
                fontSize: 18
            }}>
                Profile Edit
            </Text>

            <Button title="Save"
                componentStyle={{
                    width: "auto"
                }}
            />
        </View>

        <KeyboardAwareScrollView
            className="flex-1"
            contentContainerStyle={{
                padding: 20,
                paddingBottom: 100,
                gap: 20,
                flexGrow: 1
            }}
            enableOnAndroid={true}
            extraScrollHeight={30}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
        >
            {/*Profile Image*/}
            <View className="relative w-full p-10 flex justify-center items-center" style={{
                backgroundColor: theme.background
            }}>
                <View
                    className="w-full rounded-full flex justify-center items-center"
                    style={{
                        borderWidth: 5,
                        aspectRatio: "1/1",
                        borderColor: theme.border,
                        backgroundColor: theme.background
                    }}
                >
                    {profileInfo.profile_image && (
                        <Image
                            source={
                                typeof profileInfo.profile_image === "string"
                                    ? { uri: profileInfo.profile_image }
                                    : profileInfo.profile_image
                            }
                            style={{
                                width: "100%",
                                height: "100%",
                                borderRadius: "50%",
                            }}
                        />
                    )}
                </View>


                <Button icon={ImagePlus}
                    onPress={pickProfileImage}
                    componentStyle={{
                        width: "auto",
                        flexDirection: "row",
                        borderRadius: "100%",
                        position: "absolute",
                        bottom: 50,
                        left: 50,
                        borderColor: theme.border,
                        borderWidth: 3
                    }} />

                {profileInfo.profile_image && <Pressable onPress={() => setProfileInfo({
                    ...profileInfo,
                    profile_image: null
                })}>
                    <Text style={{
                        color: theme.accent,
                        fontWeight: "bold",
                        marginTop: 10
                    }}>
                        remove profile image
                    </Text>
                </Pressable>}
            </View>

            <View className="w-full gap-5" style={{
                backgroundColor: theme.background,
            }}>

                {/*Display Name*/}
                <View className="gap-2 w-full">
                    <Text className="w-full text-start text-2xl font-bold"
                        style={{
                            color: theme.textPrimary
                        }}>
                        Display Name
                    </Text>


                    <Input placeholder="Enter a name max 50 characters" />
                </View>

                {/*Description*/}
                <View className="gap-2 w-full">
                    <Text className="w-full text-start text-2xl font-bold"
                        style={{
                            color: theme.textPrimary
                        }}>
                        Description
                    </Text>

                    <Input placeholder="Write a brief description about yourself"
                        multiline={true}
                        noOfLines={5}
                        componentStyle={{
                            height: 120
                        }} />
                </View>
            </View>
        </KeyboardAwareScrollView>
    </SafeAreaView >
}