import { Navigate, Outlet, useParams } from "react-router-dom"
import { useEffect } from "react"
import { defaultLocale, supportedLocales, type Locale } from "@/i18n"
import { useLanguage } from "@/hooks/useLanguage"

export function LocaleLayout() {
    const { locale: urlLocale } = useParams()
    const { locale, setLocale } = useLanguage()
    const isValidLocale = !!urlLocale && supportedLocales.includes(urlLocale)

    useEffect(() => {
        if (isValidLocale && urlLocale !== locale) {
            setLocale(urlLocale as Locale)
        }
    }, [isValidLocale, urlLocale, locale, setLocale])

    if (!isValidLocale) {
        return <Navigate to={`/${defaultLocale}`} replace />
    }

    return <Outlet />
}
