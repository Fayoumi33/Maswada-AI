import { Navigate } from "react-router-dom";
import{ useAuth } from "@clerk/react";
import {Loader} from "lucide-react"
import { useLanguage } from "@/hooks/useLanguage"

function ProtectedRoute({children}: {children: React.ReactNode}) {
    const {isSignedIn , isLoaded} = useAuth()
    const { locale } = useLanguage()

    if (!isLoaded) {
        return <div className="flex items-center justify-center h-screen"><Loader/></div>
    }
    if(!isSignedIn) {
        return <Navigate to={`/${locale}/sign-in`} replace/>
    }
    return (
        <>
        {children}
        </>
    )
}

export default ProtectedRoute;