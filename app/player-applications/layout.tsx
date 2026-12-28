import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Player Trials & Scouting Application | Affillia Sports",
  },
  description:
    "Apply for representation with Affillia Sports — free football trials and scouting application for elite and semi-pro players. Reviewed personally, 48-hour response.",
  alternates: {
    canonical: "/player-applications",
  },
  openGraph: {
    type: "website",
    url: "/player-applications",
    title: "Player Trials & Scouting Application | Affillia Sports",
    description:
      "Apply for representation with Affillia Sports — free football trials and scouting application for elite and semi-pro players. Reviewed personally, 48-hour response.",
    siteName: "Affillia Sports",
    locale: "en_GB",
    images: [
      {
        url: "/og-card.jpg",
        width: 1200,
        height: 630,
        alt: "Affillia Sports — Player Application",
      },
    ],
  },
};

export default function PlayerApplicationsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
