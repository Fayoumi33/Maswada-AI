import { Link, useLocation, useNavigate } from "react-router-dom"
import {Button } from "@/components/ui/button"
import {useLanguage} from "@/hooks/useLanguage"
import { supportedLocales } from "@/i18n"
import { FormattedMessage } from "react-intl"
import { UserButton } from "@clerk/react"

export function Header() {
  const {locale , isRTL }= useLanguage()
  const navigate = useNavigate()
  const location = useLocation()

  function handleToggleLanguage() {
    const nextLocale = isRTL ? "en" : "ar"
    const localePattern = new RegExp(`^/(${supportedLocales.join("|")})(?=/|$)`)
    const newPath = location.pathname.replace(localePattern, `/${nextLocale}`)
    navigate(`${newPath}${location.search}${location.hash}`, { replace: true })
  }

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="mx-auto w-full max-w-6xl px-4 pt-4 sm:px-6 lg:px-8">
        {/* Using glass class directly - header doesn't need rounded-2xl from glass-card */}
        <div className="glass-card flex items-center justify-between gap-4 rounded-2xl px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              to={`/${locale}`}
              className="text-sm font-semibold tracking-wide"
            >
              <FormattedMessage id="title" defaultMessage="My Smart Notes"/>
            </Link>
            <span className="hidden text-xs text-muted-foreground sm:inline">
              <FormattedMessage id="header.tagline" defaultMessage="Smart Notes with AI" />
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Button onClick={handleToggleLanguage}>
              {isRTL ? (
                <FormattedMessage id="header.switchToEnglish" defaultMessage="English" />
              ) : (
                <FormattedMessage id="header.switchToArabic" defaultMessage="العربية" />
              )}
            </Button>
            <UserButton/>
          </div>
        </div>
      </div>
    </header>
  )
}
