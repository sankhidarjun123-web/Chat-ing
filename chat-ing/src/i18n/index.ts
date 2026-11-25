
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { getLanguageByCode, defaultLanguage } from "./languages";
import AsyncStorage from "@react-native-async-storage/async-storage";
// English (default)
import en from "./locales/en.json";

// Indian languages
import hi from "./locales/hi.json";
import bn from "./locales/bn.json";
import te from "./locales/te.json";
import ta from "./locales/ta.json";
import mr from "./locales/mr.json";
import gu from "./locales/gu.json";
import kn from "./locales/kn.json";
import ml from "./locales/ml.json";
import pa from "./locales/pa.json";
import ur from "./locales/ur.json";

// International languages
import es from "./locales/es.json";
import fr from "./locales/fr.json";
import de from "./locales/de.json";
import pt from "./locales/pt.json";
import ru from "./locales/ru.json";
import ja from "./locales/ja.json";
import ko from "./locales/ko.json";
import zh from "./locales/zh.json";
import ar from "./locales/ar.json";
import id from "./locales/id.json";

const resources = {
    en: { translation: en },

    // Indian languages
    hi: { translation: hi },
    bn: { translation: bn },
    te: { translation: te },
    ta: { translation: ta },
    mr: { translation: mr },
    gu: { translation: gu },
    kn: { translation: kn },
    ml: { translation: ml },
    pa: { translation: pa },
    ur: { translation: ur },

    // International languages
    es: { translation: es },
    fr: { translation: fr },
    de: { translation: de },
    pt: { translation: pt },
    ru: { translation: ru },
    ja: { translation: ja },
    ko: { translation: ko },
    zh: { translation: zh },
    ar: { translation: ar },
    id: { translation: id },
};


const LANGUAGE_KEY = "app_language";

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: "en",
        fallbackLng: "en",
        supportedLngs: Object.keys(resources),
        interpolation: {
            escapeValue: false,
        },
    });


// Change application language
export const changeAppLanguage = async (languageCode: string) => {
    const language = getLanguageByCode(languageCode);

    if (!language) {
        console.warn(`Unsupported language: ${languageCode}`);
        return false;
    }

    await i18n.changeLanguage(language.code);

    await AsyncStorage.setItem(LANGUAGE_KEY, language.code);

    return true;
};

// Get currently selected language
export const getCurrentLanguage = () => {
    const currentCode = i18n.resolvedLanguage || i18n.language;

    return (
        getLanguageByCode(currentCode) ||
        getLanguageByCode(defaultLanguage)!
    );
};


export const initializeLanguage = async () => {
    const savedLanguage = await AsyncStorage.getItem(LANGUAGE_KEY);

    const language = getLanguageByCode(savedLanguage || "en");

    await i18n.changeLanguage(language?.code || "en");
};

export default i18n;