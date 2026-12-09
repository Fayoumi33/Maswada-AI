import { Navigate, Outlet } from "react-router-dom"
import { useAuth } from "@clerk/react"

import { Footer } from "@/app/layout/Footer"
import { Header } from "@/app/layout/Header"
import { Toaster } from "@/components/ui/sonner"
import { useLanguage } from "@/hooks/useLanguage"

export function AppLayout() {
  const { isLoaded, isSignedIn } = useAuth()
  const { locale } = useLanguage()

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-foreground">
        Loading...
      </div>
    )
  }

  if (!isSignedIn) {
    return <Navigate to={`/${locale}/sign-in`} replace />
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <Toaster richColors position="top-center"/>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
