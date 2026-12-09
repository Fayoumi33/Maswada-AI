import { defaultLocale, type Locale } from "@/i18n";
import { useEffect, useState } from "react";
import { LanguageContext } from "./LanguageContext";

export function LanguageProvider({children} : {children : React.ReactNode}) {
    const [locale , setLocale] = useState<Locale>(() => localStorage.getItem('locale') as Locale || defaultLocale)
    const isRTL = locale === 'ar'

    const toggleLanguage = () => {
        setLocale(locale === 'en' ? 'ar' : 'en')
    }

    useEffect( () => {
        document.documentElement.dir = isRTL ? 'rtl' : 'ltr'
        document.documentElement.lang = locale
        localStorage.setItem('locale', locale)
    },[locale , isRTL])
    
    return(
    <LanguageContext.Provider value={{locale , setLocale , isRTL , toggleLanguage}}>
        {children}
    </LanguageContext.Provider>
)}
