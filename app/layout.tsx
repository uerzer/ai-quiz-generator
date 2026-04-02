import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Quiz Generator - Create AI-Powered Quizzes in Seconds",
  description: "Generate engaging quizzes with AI, capture leads, and boost engagement. Perfect for marketers, educators, and content creators.",
  keywords: ["quiz generator", "AI quiz", "lead generation", "content marketing", "quiz maker"],
  authors: [{ name: "AI Quiz Generator" }],
  openGraph: {
    title: "AI Quiz Generator - Create AI-Powered Quizzes in Seconds",
    description: "Generate engaging quizzes with AI, capture leads, and boost engagement.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-white">
        {children}
      </body>
    </html>
  );
}