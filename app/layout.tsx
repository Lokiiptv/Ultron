import type { Metadata, Viewport } from "next";
import { Unbounded, Space_Grotesk, JetBrains_Mono, Inter } from "next/font/google";
import "./globals.css";
import { UltronProvider } from "../lib/context/UltronContext";
import { BackgroundLayers } from "../components/ultron/BackgroundLayers";
import { Navbar } from "../components/ultron/Navbar";
import { Sidebar } from "../components/ultron/Sidebar";
import { ToastContainerWrapper } from "../components/ultron/ToastWrapper";

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  weight: ["800"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  weight: ["500", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "ULTRON — Personal Voice-First AI Command Center",
  description: "Futuristic HUD voice-first AI assistant and creator command center.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Ultron",
  },
};

export const viewport: Viewport = {
  themeColor: "#060912",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${unbounded.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${inter.variable} antialiased min-h-screen bg-[#060912] text-white flex flex-col selection:bg-[#FF7A1A]/30 selection:text-[#FFB067] pb-16 md:pb-0`}
      >
        <UltronProvider>
          {/* Background Layers */}
          <BackgroundLayers />

          {/* Top Bar */}
          <Navbar />

          {/* Main Stage & Left Rail */}
          <div className="relative z-10 flex flex-1 overflow-hidden">
            <Sidebar />
            <main className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 md:py-8 max-w-[1600px] mx-auto w-full">
              {children}
            </main>
          </div>

          {/* Toast Notification Container */}
          <ToastContainerWrapper />
        </UltronProvider>
      </body>
    </html>
  );
}
