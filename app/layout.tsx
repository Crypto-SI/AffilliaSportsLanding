import type { Metadata } from "next";
import { Inter, Alice } from "next/font/google";
import "./globals.css";
import { Provider } from "@/components/ui/provider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const alice = Alice({
  variable: "--font-alice",
  weight: ["400"],
  subsets: ["latin"],
});

export const SITE_URL = "https://www.affilliasports.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Football Agency for Elite & Semi-Pro Players | Affillia Sports",
    template: "%s | Affillia Sports",
  },
  description:
    "UK football agency for elite and semi-professional players. Licensed agents, financial advice and trials access. Free to apply, 48-hour response.",
  keywords: [
    "football agency",
    "football agent UK",
    "player representation",
    "football trials",
    "get scouted football",
    "semi-professional football",
    "sports agency",
    "Affillia Sports",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Affillia Sports",
    title: "Affillia Sports | Elite Football Agency",
    description:
      "UK football agency for elite and semi-professional players. Licensed agents, financial advice and trials access. Free to apply, 48-hour response.",
    locale: "en_GB",
    images: [
      {
        url: "/og-card.jpg",
        width: 1200,
        height: 630,
        alt: "Affillia Sports — Elite Football Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Affillia Sports | Elite Football Agency",
    description:
      "UK football agency for elite and semi-professional players. Licensed agents, financial advice and trials access. Free to apply, 48-hour response.",
    images: ["/og-card.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/images/logos/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/images/logos/favicon.svg", type: "image/svg+xml" }],
  },
  category: "Sports",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${alice.variable} antialiased`}
      >
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
