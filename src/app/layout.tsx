import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://chronocgl.app"),
  title: "ChronoCGL | Visual History Engine",
  description: "Interactive Mind Map system for SSC CGL History. Master Modern India history through zoomable, interconnected timelines.",
  keywords: ["SSC CGL", "History", "Mind Map", "Modern India", "Exam Prep", "Interactive Learning"],
  authors: [{ name: "ChronoCGL" }],
  openGraph: {
    title: "ChronoCGL | Visual History Engine",
    description: "Interactive Mind Map system for SSC CGL History",
    url: "https://chronocgl.app",
    siteName: "ChronoCGL",
    images: [{
      url: "/og-image.png",
      width: 1200,
      height: 630,
      alt: "ChronoCGL History Mind Map Preview",
    }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ChronoCGL | Visual History Engine",
    description: "Interactive Mind Map system for SSC CGL History",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} min-h-screen antialiased bg-background text-foreground`}>
        {children}
      </body>
    </html>
  );
}
