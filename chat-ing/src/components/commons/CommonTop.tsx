import { View } from "react-native";
import Button from "./Button";
import { useTheme } from "@/theme/ThemeProvider";
import { Moon, Sun, ArrowBigLeft } from "lucide-react-native";
import Selector from "./Selector";
import { languages } from "@/i18n/languages";
import { changeAppLanguage } from "@/i18n";
import { getLanguageByCode } from "@/i18n/languages";
import { useTranslation } from "react-i18next";



const CommonTop = ({ revertBtn = false, langThemSet = true, revertFunc = () => { } }: {
    revertBtn?: boolean;
    langThemSet?: boolean;
    revertFunc?: () => void;
}) => {
    const { t, i18n } = useTranslation();
    const currentLanguageCode = (
        i18n.resolvedLanguage || i18n.language || "en"
    ).split("-")[0];

    const currentLanguageLabel =
        getLanguageByCode(currentLanguageCode)?.nativeName || "English";

    const languageOptions = languages.map((language) => ({
        label: `${language.nativeName} (${language.name})`,
        value: language.code,
        onPress: async () => await changeAppLanguage(language.code),
        highlight: language.code === currentLanguageCode,
    }));
    const { theme, mode, toggleTheme } = useTheme();

    return <View className={`w-full pt-5 px-5 flex flex-row items-center ${revertBtn ? "justify-between" : "justify-end"} gap-5`}
        style={{
            backgroundColor: theme.background
        }}
    >
        {revertBtn && <View className="flex flex-row items-center">
            <Button onPress={revertFunc} icon={ArrowBigLeft}
                componentStyle={{
                    display: "flex",
                    width: 56,
                    height: 48,
                    borderRadius: 24,
                    padding: 0,
                    alignItems: "center",
                    justifyContent: "center",
                    flexDirection: "row"
                }} />
        </View>}

        {langThemSet && <View className="flex flex-row gap-5 items-center">
            {/*Language selector*/}
            <Selector title={`${t('common.language')}: ${currentLanguageLabel}`} options={languageOptions} />

            {/*The button to change toggle the theme*/}
            <Button
                icon={mode === "light" ? Moon : Sun}
                onPress={toggleTheme}
                componentStyle={{
                    display: "flex",
                    width: 56,
                    height: 48,
                    borderRadius: 24,
                    padding: 0,
                    alignItems: "center",
                    justifyContent: "center",
                    flexDirection: "row"
                }}
            />
        </View>}

    </View>
}


export default CommonTop;