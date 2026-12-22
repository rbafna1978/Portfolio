import type { Metadata } from "next";
import "./globals.css";
import { Bebas_Neue, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas-neue",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const title = "Rishit Bafna | Backend and ML systems";
const description =
  "I build backend and ML systems and care about what happens when they fail. MS CS at ASU, graduating May 2027. Looking for new grad roles, open to relocation.";
const images = [
  { url: "/og-image.png", width: 1200, height: 630, alt: "Rishit Bafna, backend and ML systems. MS CS at ASU, graduating May 2027. Open to relocation." },
];

export const metadata: Metadata = {
  metadataBase: new URL("https://rishitbafna.vercel.app"),
  title,
  description,
  openGraph: { title, description, url: "/", siteName: "Rishit Bafna", images, locale: "en_US", type: "website" },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${bebasNeue.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable} antialiased`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
