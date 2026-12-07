"use client"
import "./globals.css";
import ConditionalHeaders from "@/components/atom/ConditionalHeaders"
import ConditionalFooter from "@/components/atom/ConditionalFooter"
import StoreProvider from "@/provider/StoreProvider"
import AuthProvider from "@/provider/AuthProvider"
import { Toaster } from "sonner";
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
    >
      <body>
        <StoreProvider>
<AuthProvider>

        <ConditionalHeaders />
        <Toaster position="bottom-right" richColors theme="dark" visibleToasts={5}
          expand={true}
          gap={12}
          />
        {children}
        <ConditionalFooter />

          </AuthProvider>
          </StoreProvider>
      </body>
    </html>
  );
}
