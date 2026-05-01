import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const siteUrl = "https://yourname.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Your Name — Full Stack Developer",
    template: "%s | Your Name",
  },
  description:
    "Full-stack developer specializing in Next.js, React, Node.js, and modern web platforms. Available for freelance and contract work.",
  keywords: ["Full Stack Developer", "Next.js", "React", "Node.js", "TypeScript", "Web Developer", "Freelance"],
  authors: [{ name: "Your Name", url: siteUrl }],
  creator: "Your Name",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Your Name — Full Stack Developer",
    description: "Modern web apps built end-to-end with Next.js, React, and Node.js.",
    siteName: "Your Name",
  },
  twitter: {
    card: "summary_large_image",
    title: "Your Name — Full Stack Developer",
    description: "Modern web apps built end-to-end with Next.js, React, and Node.js.",
    creator: "@yourhandle",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: siteUrl },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
