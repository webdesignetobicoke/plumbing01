import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aspen Mountain Plumbing - Wyoming Plumbing & HVAC Services",
  description: "At Aspen Mountain Plumbing, we make sure that Wyoming residents receive the best plumbing service from our team of experienced, licensed, plumbing technicians.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Lato:wght@300;400;700;900&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
