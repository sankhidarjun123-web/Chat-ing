
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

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

export default i18n;