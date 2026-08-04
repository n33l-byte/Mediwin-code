import { createContext, useContext, useEffect, useState } from "react";
import { translations } from "@/i18n";

const LangContext = createContext(null);

export const LangProvider = ({ children }) => {
    const [lang, setLang] = useState(() => localStorage.getItem("site-lang") || "en");

    useEffect(() => {
        localStorage.setItem("site-lang", lang);
        document.documentElement.lang = lang;
    }, [lang]);

    const t = (key) => translations[lang]?.[key] ?? translations.en[key] ?? key;

    return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
};

export const useLang = () => useContext(LangContext);
