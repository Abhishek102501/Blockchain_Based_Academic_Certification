import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"
import { Suspense } from "react"
import { WalletProvider } from "@/components/web3/wallet-provider"

export const metadata: Metadata = {
  title: "CertChain — Trusted credentials. Verified forever.",
  description: "Issue, manage, and verify academic certificates with cryptographic integrity on Ethereum Sepolia.",
  applicationName: "CertChain",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "CertChain — Trusted credentials. Verified forever.",
    description: "Issue, manage, and verify academic certificates with cryptographic integrity on Ethereum Sepolia.",
    siteName: "CertChain",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "CertChain — Trusted credentials. Verified forever." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "CertChain — Trusted credentials. Verified forever.",
    description: "Issue, manage, and verify academic certificates with cryptographic integrity on Ethereum Sepolia.",
    images: ["/og.png"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <WalletProvider>
            <Suspense fallback={null}>
              {children}
              <Toaster />
              <Analytics />
            </Suspense>
          </WalletProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
