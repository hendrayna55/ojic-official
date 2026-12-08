import { createContext, useContext, useEffect, useState } from 'react';
import { translations } from '../Home/data';

const LanguageContext = createContext(null);
const LANGUAGE_STORAGE_KEY = 'ojic-language';
const supportedLanguages = ['en', 'id', 'ja'];

function getInitialLanguage() {
    const savedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);

    return supportedLanguages.includes(savedLanguage) ? savedLanguage : 'en';
}

export function LanguageProvider({ children }) {
    const [language, setLanguageState] = useState(getInitialLanguage);

    useEffect(() => {
        document.documentElement.lang = language;
        window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    }, [language]);

    const setLanguage = (nextLanguage) => {
        if (!supportedLanguages.includes(nextLanguage)) {
            throw new Error(`Unsupported language: ${nextLanguage}`);
        }

        setLanguageState(nextLanguage);
    };

    return (
        <LanguageContext.Provider
            value={{ language, setLanguage, copy: translations[language] }}
        >
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);

    if (context === null) {
        throw new Error('useLanguage must be used within a LanguageProvider.');
    }

    return context;
}
