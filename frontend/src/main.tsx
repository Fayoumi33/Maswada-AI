import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import App from "@/app/App"
import { ClerkProvider } from "@clerk/react";
import { LanguageProvider } from "@/contexts/LanguageProvider";
import { IntlWrapper } from "./components/common/intlWrapper";

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY
if (!PUBLISHABLE_KEY) {
  throw new Error("Missing publishable key")
}
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LanguageProvider>
      <IntlWrapper>
    <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
      <App />
    </ClerkProvider>
      </IntlWrapper>
    </LanguageProvider>
  </StrictMode>,
);
