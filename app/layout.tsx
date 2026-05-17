import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Creator Tax Deduction Finder – Find Every Deduction You Deserve",
  description: "AI-powered tax deduction finder for YouTubers, streamers, and content creators. Upload bank statements and receipts to automatically identify deductible business expenses."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="14bd5dd3-ce17-492c-957c-d2fb22334d95"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
