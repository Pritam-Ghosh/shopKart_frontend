"use client"
import "./globals.css";
import ConditionalHeaders from "@/components/atom/ConditionalHeaders"
import ConditionalFooter from "@/components/atom/ConditionalFooter"
import { Toaster } from "sonner";
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
    >
      <body>
        <ConditionalHeaders />
                    <Toaster position="bottom-right" richColors theme="dark" visibleToasts={5}
                      expand={true}
                      gap={12}
                    />
        {children}
        <ConditionalFooter />

      </body>
    </html>
  );
}
