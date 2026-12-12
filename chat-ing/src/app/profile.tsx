import { View, Text, Pressable } from "react-native";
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
import Selector from "@/components/commons/Selector";
import { useTranslation } from "react-i18next";
import { useRouter } from "expo-router";



export default function ProfileScreen() {

    const { theme } = useTheme();
    const { t } = useTranslation();
    const router = useRouter();


    /*Profile Informations for a user, includes it's display name, date of birth, and a short description
    and of course profile-image*/
    const [profileInfo, setProfileInfo] = useState<User>({
        display_name: "",
        profile_image: null,
        date_of_birth: null,
        description: ""
    });

    /*Useful date of birth state which would be useful for giving full date of birth
    */
    const [dob, setDob] = useState({
        day: "",
        month: "",
        year: ""
    });

    /*Array of months*/
    const months = t("profile.months", { returnObjects: true }) as string[];


    const currentYear = new Date().getFullYear();

    /*Array of years*/
    const years = Array.from(
        { length: 100 },
        (_, i) => String(currentYear - i)
    );

    const daysInMonth = dob.month && dob.year
        ? new Date(
            Number(dob.year),
            Number(dob.month),
            0
        ).getDate()
        : 31;

    /*Array of days in the selected month*/
    const days = Array.from(
        { length: daysInMonth },
        (_, i) => String(i + 1)
    );

    /*Function to return the full date of birth after the selection
    in updated dob format (YYYY-MM-DD)*/
    const updateDOB = (
        day: string,
        month: string,
        year: string
    ) => {
        setDob({ day, month, year });

        if (day && month && year) {
            const formattedDate = [
                year,
                month.padStart(2, "0"),
                day.padStart(2, "0")
            ].join("-");

            setProfileInfo(prev => ({
                ...prev,
                date_of_birth: formattedDate
            }));
        }
    };

    /*Function to pick a profile image from the device's gallery or camera
    and set it to the profileInfo state*/
    const pickProfileImage = async () => {

        const image = await pickImage();

        if (image) {
            setProfileInfo({
                ...profileInfo,
                profile_image: image.uri
            });
        }
    }

    /*Function to leave the current page and directly go to the
    chat interface tabs, or if you are updating the profile, to leave the current page*/
    const handleSkip = () => {

        router.replace("/(tabs)");
    }

    return <SafeAreaView className="flex-1"
        style={{
            backgroundColor: theme.background,
        }}>

        <CommonTop />

        <View className="justify-between flex-row items-center w-full py-3 px-5">

            <Button onPress={handleSkip} icon={ArrowBigLeft}
                componentStyle={{
                    width: "auto"
                }}
            />

            <Text style={{
                color: theme.primary,
                fontWeight: "bold",
                fontSize: 18
            }}>
                {t("profile.edit_title")}
            </Text>

            <Button onPress={() => router.replace("/(tabs)")} title={t("profile.save")}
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
                        {t("profile.remove_profile_image")}
                    </Text>
                </Pressable>}
            </View>

            <View className="w-full gap-5" style={{
                backgroundColor: theme.background,
            }}>


                {/*Date of Birth*/}
                <View className="gap-2 w-full">

                    <Text
                        className="text-2xl font-bold"
                        style={{ color: theme.textPrimary }}
                    >
                        {t("profile.date_of_birth")}
                    </Text>

                    <View className="flex-row gap-2 w-full">

                        {/* Day */}
                        <View className="flex-1">
                            <Selector
                                title={dob.day || t("profile.day")}
                                options={days.map(day => ({
                                    label: day,
                                    value: day,
                                    highlight: dob.day === day,
                                    onPress: () => {
                                        updateDOB(day, dob.month, dob.year);
                                    }
                                }))}
                                componentStyle={{
                                    borderRadius: 10,
                                    padding: 10,
                                    borderColor: theme.primary,
                                    borderWidth: 1
                                }}
                            />
                        </View>

                        {/* Month */}
                        <View className="flex-1">
                            <Selector
                                title={
                                    dob.month
                                        ? months[Number(dob.month) - 1]
                                        : t("profile.month")
                                }
                                options={months.map((month, index) => ({
                                    label: month,
                                    value: String(index + 1),
                                    highlight: dob.month === String(index + 1),
                                    onPress: () => {
                                        updateDOB(
                                            dob.day,
                                            String(index + 1),
                                            dob.year
                                        );
                                    }
                                }))}
                                componentStyle={{
                                    borderRadius: 10,
                                    padding: 10,
                                    borderColor: theme.primary,
                                    borderWidth: 1
                                }}
                            />
                        </View>

                        {/* Year */}
                        <View className="flex-1">
                            <Selector
                                title={dob.year || t("profile.year")}
                                options={years.map(year => ({
                                    label: year,
                                    value: year,
                                    highlight: dob.year === year,
                                    onPress: () => {
                                        updateDOB(
                                            dob.day,
                                            dob.month,
                                            year
                                        );
                                    }
                                }))}
                                componentStyle={{
                                    borderRadius: 10,
                                    padding: 10,
                                    borderColor: theme.primary,
                                    borderWidth: 1
                                }}
                            />
                        </View>

                    </View>
                </View>

                {/*Display Name*/}
                <View className="gap-2 w-full">
                    <Text className="w-full text-start text-2xl font-bold"
                        style={{
                            color: theme.textPrimary
                        }}>
                        {t("profile.display_name")}
                    </Text>


                    <Input placeholder={t("profile.display_name_placeholder")} />
                </View>

                {/*Description*/}
                <View className="gap-2 w-full">
                    <Text className="w-full text-start text-2xl font-bold"
                        style={{
                            color: theme.textPrimary
                        }}>
                        {t("profile.description")}
                    </Text>

                    <Input placeholder={t("profile.description_placeholder")}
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
