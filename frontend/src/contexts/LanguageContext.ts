import  { type Locale} from '@/i18n'
import { createContext } from 'react'

export interface LanguageContextType {
    locale: Locale
    setLocale: (locale : Locale) => void
    isRTL: boolean
    toggleLanguage: ()=> void
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

