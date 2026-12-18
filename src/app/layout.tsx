import type { Metadata, Viewport } from "next";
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
  title: "Jainish Devpura | Full Stack & AI Developer",
  description: "B.Tech Computer Science student at NMIMS Shirpur building scalable Node.js backends, React/Next.js apps, and RAG-powered AI projects.",
  keywords: [
    "Jainish Devpura",
    "Full Stack Developer",
    "Backend Developer",
    "Node.js Developer",
    "Next.js Developer",
    "MERN Stack Developer",
    "RAG",
    "LangChain",
    "NMIMS Shirpur",
    "Software Engineer Portfolio",
  ],
  authors: [{ name: "Jainish Devpura", url: "https://github.com/Jainishd24" }],
  openGraph: {
    title: "Jainish Devpura | Full Stack & AI Developer",
    description: "Scalable backends, RAG-powered AI apps, and full stack projects. View my projects, certifications, and experience.",
    url: "https://portfolio-theta-ruddy-65.vercel.app",
    siteName: "Jainish Devpura Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jainish Devpura | Full Stack & AI Developer",
    description: "Node.js backends, Next.js apps, and RAG-powered AI projects.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#030712",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Inline blocker script to prevent theme flashing */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  document.documentElement.setAttribute('data-theme', 'dark');
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="relative min-h-screen bg-bg-dark text-slate-100 flex flex-col selection:bg-cyan-500/30 selection:text-cyan-200 transition-colors duration-300">
        {/* Decorative background grids */}
        <div className="pointer-events-none fixed inset-0 z-0 hero-glow" />
        <div className="pointer-events-none fixed inset-0 z-0 grid-bg opacity-[0.25]" />
        
        {/* Ambient moving blurs */}
        <div className="pointer-events-none fixed top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-cyan-900/10 blur-[120px] animate-glow" />
        <div className="pointer-events-none fixed bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-violet-900/10 blur-[120px] animate-glow [animation-delay:4s]" />

        {/* Content wrap */}
        <div className="relative z-10 flex flex-col flex-1">
          {children}
        </div>
      </body>
    </html>
  );
}
