import type { Metadata } from "next";
import "./globals.css";
import CometCursor from "./components/CometCursor";

export const metadata: Metadata = {
  title: "Nehra — Build and Deploy Your Next Big Idea",
  description:
    "The most advanced and flexible platform for building and deploying high-performance websites.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://api.fontshare.com/v2/css?f[]=general-sans@300,400,500,600,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <CometCursor />
        {children}
      </body>
    </html>
  );
}
