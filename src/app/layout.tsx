import type { Metadata } from "next";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { Cursor } from "@/components/layout/Cursor";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import PageTransition from "@/components/primitives/Transition";
import { AboutChatbot } from "@/components/layout/AboutChatbot";
import "./globals.css";
import "./studio.css";

export const metadata: Metadata = {
  title: "Bhumit Singh — Engineer & AI Systems Builder",
  description:
    "Portfolio of Bhumit Singh — a B.Tech CSE (AI & ML) undergrad in Indore, India, exploring machine learning, AI agents and web development.",
  authors: [{ name: "Bhumit Singh" }],
  openGraph: {
    title: "Bhumit Singh — Engineer & AI Systems Builder",
    description:
      "AI applications and machine learning projects by Bhumit Singh — full-stack & AI engineering from Indore, India.",
    type: "website",
  },
  twitter: {
    card: "summary",
  },
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('theme')==='dark')document.documentElement.classList.add('dark')}catch{}",
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700&family=Manrope:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div className="intro-mark" aria-hidden="true">
          BS<span>.</span>
        </div>
        <SmoothScroll />
        <ScrollProgress />
        <Cursor />
        <SiteHeader />
        <PageTransition>
          <main>{children}</main>
        </PageTransition>
        <AboutChatbot />
        <SiteFooter />
      </body>
    </html>
  );
}
