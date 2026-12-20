import type { Metadata, Viewport } from "next"

import { cn } from "@/lib/utils"
import { attributeRootLayoutRequest } from "@/lib/otel/layout"
import "./globals.css"
import { BottomCorners, LegalLinks, TopCorners } from "@/components/corners"
import { TooltipProvider } from "@/components/ui/tooltip"
import { fontVariables } from "@/lib/fonts"

import { SITE_DESC, SITE_NAME, SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // The home is the site's name alone; other pages are `<Page> | <Site>`.
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  description: SITE_DESC,
  applicationName: SITE_NAME,
  authors: [{ name: "Loki", url: "https://zyx.tw" }],
  creator: "Loki",
  keywords: ["Plump", "3D", "SVG", "extrude", "three.js", "zyx"],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESC,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESC,
  },
}

// Safari tints its bars from theme-color: the page's background.
export const viewport: Viewport = { themeColor: "#fdfdfc" }

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // Client attribution for Sensorium — see @workspace/otel/layout for why
  // this has to run here (Node.js Server Component) and not middleware.
  await attributeRootLayoutRequest()

  return (
    <html lang="en" className={cn("antialiased", fontVariables, "font-sans")}>
      <body>
        <TooltipProvider>
          <TopCorners trail={[{ label: SITE_NAME }]} />
          {children}
          <BottomCorners links={<LegalLinks />} />
        </TooltipProvider>
      </body>
    </html>
  )
}
