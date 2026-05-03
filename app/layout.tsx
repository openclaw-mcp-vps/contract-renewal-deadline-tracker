import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Contract Renewal Deadline Tracker — Never Miss a Renewal",
  description: "Track contract renewal dates and receive escalating email alerts 30, 14, 7, and 1 day before auto-renewal deadlines. Built for small business owners and legal teams."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="6e23665a-fbf7-43af-abd9-738910403d3e"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  );
}
