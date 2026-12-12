import { Text, View, Image, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/theme/ThemeProvider";
import { useState, useRef } from "react";
import Input from "@/components/commons/Input";
import Button from "@/components/commons/Button";
import CountryPicker, {
    Country,
    CountryCode,
} from "react-native-country-picker-modal";
import { chatIcon } from "@/data/images";
import { getExampleNumber, CountryCode as PhoneCountryCode } from "libphonenumber-js";
import examples from "libphonenumber-js/mobile/examples";
import { useTranslation } from "react-i18next";
import CommonTop from "@/components/commons/CommonTop";
import { useRouter } from "expo-router";


export default function AuthenticateScreen() {

    const { t } = useTranslation();
    const { theme } = useTheme();
    const router = useRouter();

    /* Common informations for the mobile number including the country code,
    the calling code, and also the phone number.*/
    const [countryCode, setCountryCode] = useState<CountryCode>("IN");
    const [callingCode, setCallingCode] = useState("91");
    const [ph, setPh] = useState("");

    /* OTP related informations */
    const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
    const otpInputRefs = useRef<any[]>([]);
    const [sentOtp, setSendOtp] = useState(false);
    const handleOtpChange = (text: string, index: number) => {
        const digit = text.replace(/\D/g, "").slice(-1);

        const updatedOtp = [...otp];
        updatedOtp[index] = digit;

        setOtp(updatedOtp);

        // Move to next input
        if (digit && index < 5) {
            otpInputRefs.current[index + 1]?.focus();
        }
    };
    const handleOtpKeyPress = (index: number, key: string) => {
        if (key === "Backspace" && index > 0) {
            const updatedOtp = [...otp];

            updatedOtp[index - 1] = "";
            setOtp(updatedOtp);

            otpInputRefs.current[index - 1]?.focus();
        }
    };

    const onSelect = (country: Country) => {
        setCountryCode(country.cca2);
        setCallingCode(country.callingCode[0]);
    };

    const example = getExampleNumber(countryCode as PhoneCountryCode, examples);

    const limit = example?.nationalNumber.length;

    /*The full final phone number of the user to send otp onto*/
    const fullPhoneNumber = `+${callingCode}${ph}`;
    return (
        <SafeAreaView className="flex-1 relative"
            style={{
                backgroundColor: theme.background,
            }}>

            {/*Theme setting top component*/}
            <CommonTop revertBtn={sentOtp} revertFunc={() => setSendOtp(false)} />

            {/*Main container of the screen, with phone number input and country code selection
            also the otp screen*/}
            <View className="flex w-full h-full items-center flex-col gap-5 p-5 mt-20"
                style={{
                    backgroundColor: theme.background,
                }}
            >
                {/*Application icon*/}
                <View className="w-full">
                    <Image source={chatIcon} style={{ width: 100, height: 100, borderRadius: 30 }} resizeMode="contain" />
                </View>

                {sentOtp ?
                    <>
                        <Text className="text-4xl p-2 font-bold text-start w-full"
                            style={{
                                color: theme.textPrimary
                            }}>
                            {t('auth.otp')}
                        </Text>

                        <Text className="text-md p-2 text-start w-full"
                            style={{
                                color: theme.textSecondary
                            }}>
                            {t('auth.input_placeholderr_otp')}
                        </Text>
                        {/*OTP Input*/}
                        <View className="flex flex-row gap-2 items-center justify-center">
                            {Array.from({ length: 6 }, (_, index) => (<Input ref={(ref) => {
                                otpInputRefs.current[index] = ref;
                            }} key={index} value={otp[index]}
                                onChangeText={(text) => handleOtpChange(text, index)}
                                onKeyPress={(e) =>
                                    handleOtpKeyPress(index, e.nativeEvent.key)
                                }
                                keyboardType="numeric"
                                limit={1}
                                textStyle={{
                                    textAlign: "center"
                                }}
                                componentStyle={{
                                    width: "auto",
                                    aspectRatio: "1/1"
                                }}
                            />))}
                        </View>

                        <Button
                            title={t('auth.verify')}
                            onPress={() => router.replace("/profile")}
                        />

                    </>
                    : <>
                        {/*Phone number input*/}
                        <Text
                            className="text-4xl p-2 font-bold w-full text-start"
                            style={{ color: theme.textPrimary }}
                        >
                            {t('auth.phone_no')}
                        </Text>

                        <View className="flex gap-2 items-center flex-row">

                            {/*Country Code informations*/}
                            <View style={{
                                backgroundColor: theme.background,
                                borderWidth: 3,
                                borderColor: theme.border,
                                borderRadius: 5,
                                padding: 5,
                                display: "flex",
                                flexDirection: "row",
                                alignItems: "center",
                                gap: 2
                            }}>
                                <Text style={{
                                    color: theme.textSecondary
                                }}>
                                    {callingCode && callingCode.length > 0 ? `+${callingCode}` : ""}
                                </Text>

                                <CountryPicker
                                    countryCode={countryCode}
                                    withFilter
                                    withFlag
                                    withEmoji
                                    withCallingCode
                                    onSelect={onSelect}
                                    theme={{
                                        backgroundColor: theme.background,
                                        onBackgroundTextColor: theme.textPrimary,
                                        primaryColor: theme.textPrimary,
                                        primaryColorVariant: theme.textSecondary,
                                        filterPlaceholderTextColor: theme.textSecondary,
                                        fontSize: 15,
                                    }}
                                />
                            </View>

                            {/*Main phone number*/}
                            <Input
                                value={ph}
                                onChangeText={(text: string) => setPh(text)}
                                placeholder={t('auth.input_placeholder_ph')}
                                keyboardType="phone-pad"
                                componentStyle={{
                                    width: "auto",
                                    flex: 1
                                }}
                                limit={limit}
                            />
                        </View>

                        <Button title={t('auth.get_otp')}
                            onPress={() => setSendOtp(true)}
                        /></>}
            </View>


            {/* Bottom decorative view */}
            <View
                className="absolute bottom-0 w-full rounded-t-full aspect-video p-5 pt-10 gap-10"
                style={{
                    backgroundColor: theme.primary,
                }}
            >
                <Text className="w-full text-center text-lg font-bold"
                    style={{
                        color: theme.background
                    }}>
                    {t('auth.encrypted')}
                </Text>

                <Text className="w-full text-center text-md italic"
                    style={{
                        color: theme.surface
                    }}>
                    {t('auth.powered')}
                </Text>
            </View>

        </SafeAreaView>
    );
}