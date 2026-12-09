import { Link } from "react-router-dom"
import { FormattedMessage } from "react-intl"

import { GlassCard } from "@/components/common/GlassCard"
import { useLanguage } from "@/hooks/useLanguage"

export function NotFoundPage() {
  const { locale } = useLanguage()
  return (
    <GlassCard className="px-6 py-12 text-center sm:px-10">
      <h1 className="text-2xl font-semibold text-zinc-900">
        <FormattedMessage id="notFound.title" defaultMessage="This page drifted away" />
      </h1>
      <p className="mt-3 text-sm text-zinc-600">
        <FormattedMessage id="notFound.description" defaultMessage="The route you are looking for does not exist yet." />
      </p>
      <Link
        to={`/${locale}`}
        className="mt-6 inline-flex items-center justify-center rounded-full border border-black/10 px-4 py-2 text-sm font-medium text-zinc-900 transition hover:text-zinc-700"
      >
        <FormattedMessage id="notFound.backHome" defaultMessage="Back to home" />
      </Link>
    </GlassCard>
  )
}
