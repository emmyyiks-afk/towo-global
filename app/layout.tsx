import type { Metadata, Viewport } from "next";
import "@fontsource/archivo/700.css";
import "@fontsource/archivo/800.css";
import "@fontsource/archivo/900.css";
import "@fontsource/barlow/400.css";
import "@fontsource/barlow/500.css";
import "@fontsource/barlow/600.css";
import "@fontsource/barlow/700.css";
import "@fontsource/playfair-display/500-italic.css";
import "@fontsource/playfair-display/500.css";
import "./globals.css";

import SplashScreen from "@/components/SplashScreen";
import SiteChrome from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: {
    default: "Towo Global | Premium Cars, Beds & Home Decor",
    template: "%s | Towo Global",
  },
  description:
    "Towo Motors sells clean, inspected petrol cars. Towo Home sells beds, mattresses, pillows and home decor. Direct from the real seller, no agent fees.",
  icons: { icon: "/images/towo-logo.png" },
};

export const viewport: Viewport = {
  themeColor: "#FAF6EC",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SplashScreen />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}