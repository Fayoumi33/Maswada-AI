import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"

import { AppLayout } from "@/app/layout/AppLayout"
import { LocaleLayout } from "@/app/layout/LocaleLayout"
import { HomePage } from "@/app/pages/HomePage"
import { NotFoundPage } from "@/app/pages/NotFoundPage"
import SignInPage from "./pages/SignInPage"
import SignUpPage from "./pages/SignUpPage"
import NoteDetailPage from "@/app/pages/NoteDetailPage"
import ProtectedRoute from "@/components/common/ProtectedRoute"
import { useLanguage } from "@/hooks/useLanguage"

function RootRedirect() {
  const { locale } = useLanguage()
  return <Navigate to={`/${locale}`} replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/:locale" element={<LocaleLayout />}>
          <Route path="sign-in" element={<SignInPage/>} />
          <Route path="sign-up" element={<SignUpPage/>} />
          <Route element={ <ProtectedRoute><AppLayout /></ProtectedRoute> }>
            <Route index element={<HomePage />} />
            <Route path="notes/:id" element={<NoteDetailPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
