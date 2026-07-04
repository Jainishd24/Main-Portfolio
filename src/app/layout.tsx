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
  title: "Jainish Devpura | Full Stack & Backend Developer Intern",
  description: "Computer Science undergraduate specializing in the MERN stack (MongoDB, Express, React, Node.js) and AWS cloud services. Seeking developer internship opportunities.",
  keywords: [
    "Jainish Devpura",
    "Full Stack Developer",
    "Backend Developer",
    "Node.js Intern",
    "MERN Stack Developer",
    "Software Engineering Intern",
    "NMIMS Computer Science",
    "React Developer",
    "AWS Intern",
  ],
  authors: [{ name: "Jainish Devpura", url: "https://github.com/Jainishd24" }],
  openGraph: {
    title: "Jainish Devpura | Full Stack & Backend Developer Portfolio",
    description: "Computer Science undergraduate specializing in Node.js, React, and cloud architectures. View projects and resume.",
    url: "https://jainishdevpura.vercel.app", // standard expected deployment domain
    siteName: "Jainish Devpura Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jainish Devpura | Full Stack & Backend Developer",
    description: "Computer Science undergraduate specializing in Node.js, React, and cloud architectures. View projects and resume.",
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
    >
      <body className="relative min-h-screen bg-bg-dark text-slate-100 flex flex-col selection:bg-cyan-500/30 selection:text-cyan-200">
        {/* Decorative background gradients */}
        <div className="pointer-events-none fixed inset-0 z-0 hero-glow" />
        <div className="pointer-events-none fixed inset-0 z-0 grid-bg opacity-30" />
        
        {/* Dynamic moving ambient glow blur in background */}
        <div className="pointer-events-none fixed top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-cyan-900/10 blur-[120px] animate-glow" />
        <div className="pointer-events-none fixed bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-violet-900/10 blur-[120px] animate-glow [animation-delay:4s]" />

        {/* Content Wrapper */}
        <div className="relative z-10 flex flex-col flex-1">
          {children}
        </div>
      </body>
    </html>
  );
}
