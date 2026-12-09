import { useLanguage } from "@/hooks/useLanguage";
import { messages } from "@/i18n";
import { IntlProvider } from "react-intl";


export function IntlWrapper( {children} : {children : React.ReactNode}){
    const {locale} = useLanguage()
    return (
        <IntlProvider locale={locale} messages={messages[locale]}>
            {children}
        </IntlProvider>
    )
}