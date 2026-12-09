import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import siteConfig from "@/config/siteConfig";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_DESCRIPTION =
  "Step-by-step IELTS and Spoken English coaching explained clearly in Bengali for students across Bangladesh.";

export const metadata = {
  title: `${siteConfig.academyName} | ${siteConfig.tagline}`,
  description: SITE_DESCRIPTION,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg-light text-text-primary font-sans">
        {children}
      </body>
    </html>
  );
}
