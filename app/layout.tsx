import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "./providers";

export const metadata: Metadata = {
  title: "SecurePatch Manager",
  description: "Mission-critical security patch management framework",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-slate-50 font-sans">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
