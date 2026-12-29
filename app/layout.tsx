import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/components/providers/language-provider";
import { AuthProvider } from "@/components/providers/auth-provider";
import { DbInitializer } from "@/components/providers/db-initializer";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.codedesignla.com"),
  title: {
    default: "CodeDesignLA | Diseño Web, Branding y Presencia Digital en Waterbury, CT",
    template: "%s | CodeDesignLA",
  },
  description:
    "CodeDesignLA crea sitios web profesionales, tiendas en línea, logos, marcas, redes sociales y perfiles de empresa en Google para negocios en Waterbury, Connecticut y en línea. Web design, branding and digital presence in Spanish and English.",
  keywords: [
    "diseño web Waterbury CT",
    "web design Waterbury CT",
    "diseño de páginas web",
    "tiendas en línea",
    "diseño de logos",
    "branding",
    "redes sociales para negocios",
    "perfil de empresa en Google",
    "diseño de interiores",
    "tarjetas de presentación",
    "CodeDesignLA",
    "publicidad para negocios",
    "publicidad en redes sociales",
    "crear página web",
    "páginas web para negocios",
    "advertising for small business",
    "website design near me",
    "web designer Waterbury",
    "logo design Waterbury CT",
    "social media marketing Waterbury",
  ],
  alternates: {
    canonical: "https://www.codedesignla.com",
    languages: {
      es: "https://www.codedesignla.com",
      en: "https://www.codedesignla.com",
      "x-default": "https://www.codedesignla.com",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  authors: [{ name: "CodeDesignLA" }],
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: "CodeDesignLA | Diseño Web, Branding y Presencia Digital",
    description:
      "Sitios web, tiendas en línea, logos, marcas, redes sociales y perfiles de Google para negocios en Waterbury, CT y en línea.",
    url: "https://www.codedesignla.com",
    images: [
      {
        url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=630&fit=crop",
        width: 1200,
        height: 630,
        alt: "CodeDesignLA — diseño web y presencia digital",
      },
    ],
    siteName: "CodeDesignLA",
    locale: "es_US",
    alternateLocale: ["en_US"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CodeDesignLA | Diseño Web, Branding y Presencia Digital",
    description:
      "Sitios web, tiendas en línea, logos, marcas y redes sociales para negocios en Waterbury, CT y en línea.",
    images: ["https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=630&fit=crop"],
  },
};


const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "CodeDesignLA",
  url: "https://www.codedesignla.com",
  email: "leonardolnex@gmail.com",
  telephone: "+1-570-914-4529",
  address: {
    "@type": "PostalAddress",
    streetAddress: "661 Wilson St",
    addressLocality: "Waterbury",
    addressRegion: "CT",
    postalCode: "06708",
    addressCountry: "US",
  },
  areaServed: ["Waterbury, CT", "Connecticut", "United States", "Online"],
  knowsLanguage: ["es", "en"],
  description:
    "Diseño web, tiendas en línea, logos y marcas, redes sociales, perfiles de empresa en Google, diseño de interiores y automatización para negocios.",
  sameAs: [
    "https://facebook.com/codedesignla",
    "https://instagram.com/codedesignla",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${roboto.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <LanguageProvider>
            <AuthProvider>
              <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
            />
            <DbInitializer />
              {children}
            </AuthProvider>
          </LanguageProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
