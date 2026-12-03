import Header from "@/components/header";
import Sidebar from "@/components/sidebar";
import { ClerkProvider } from "@clerk/nextjs";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Ecologistics",
  description: "Ecologistics Web Portal",
  icons: ["/images/ecologistics-icon.png"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="flex flex-col min-h-screen bg-background font-sans antialiased">
        <ClerkProvider>
          <Header />
          {/* fill remaining vertical space */}
          <div className="flex grow">
            <Sidebar />
            {children}
          </div>
          <SpeedInsights />
        </ClerkProvider>
      </body>
    </html>
  );
}
