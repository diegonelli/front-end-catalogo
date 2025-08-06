import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL('https://melissa.com.br'),
  title: {
    default: "Melissa Brasil - Calçados Femininos",
    template: "%s | Melissa Brasil"
  },
  description: "Descubra a coleção completa de calçados femininos Melissa. Sandálias, sapatos e botas com design exclusivo e qualidade superior.",
  keywords: "melissa, calçados femininos, sandálias, sapatos, botas, melissa brasil",
  authors: [{ name: "Melissa Brasil" }],
  creator: "Melissa Brasil",
  publisher: "Melissa Brasil",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://melissa.com.br',
    siteName: 'Melissa Brasil',
    title: 'Melissa Brasil - Calçados Femininos',
    description: 'Descubra a coleção completa de calçados femininos Melissa.',
    images: [
      {
        url: '/melissa-logo.png',
        width: 1200,
        height: 630,
        alt: 'Melissa Brasil',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Melissa Brasil - Calçados Femininos',
    description: 'Descubra a coleção completa de calçados femininos Melissa.',
    images: ['/melissa-logo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <head>
        {/* Preconnect para recursos externos */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preconnect" href="https://picsum.photos" />
        
        {/* DNS prefetch */}
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://picsum.photos" />
        
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        
        {/* Manifest */}
        <link rel="manifest" href="/manifest.json" />
        
        {/* Theme color */}
        <meta name="theme-color" content="#000000" />
        <meta name="msapplication-TileColor" content="#000000" />
        
        {/* Performance hints */}
        <meta httpEquiv="x-dns-prefetch-control" content="on" />
      </head>
      <body suppressHydrationWarning={true}>
        {children}
      </body>
    </html>
  )
}
