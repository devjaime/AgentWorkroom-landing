import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AgentWorkroom — Tu sistema operativo personal de IA",
  description:
    "Local-first, agnóstico de modelo, open-source. Construido sobre OpenClaw. Corre 24/7 en tu hardware. Porque el acoplamiento al modelo es la nueva deuda técnica.",
  keywords: [
    "AI OS",
    "local-first AI",
    "open-source agents",
    "OpenClaw",
    "AgentWorkroom",
    "model-agnostic",
    "personal AI",
  ],
  authors: [{ name: "Jaime Hernández", url: "https://github.com/devjaime" }],
  creator: "Jaime Hernández (@devjaime)",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.svg",
  },
  openGraph: {
    title: "AgentWorkroom — Tu sistema operativo personal de IA",
    description:
      "Local-first. Agnóstico por diseño. Porque el acoplamiento al modelo es la nueva deuda técnica.",
    type: "website",
    url: "https://agentworkroom.dev",
    siteName: "AgentWorkroom",
  },
  twitter: {
    card: "summary_large_image",
    title: "AgentWorkroom",
    description: "Tu sistema operativo personal de IA. Local-first. Agnóstico por diseño.",
    creator: "@devjaime",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[#0A0A0B] text-[#F5F5F7] antialiased">
        {children}
      </body>
    </html>
  );
}
