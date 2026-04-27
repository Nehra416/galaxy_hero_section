import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EOS — Web3 at the Speed of Experience",
  description: "Powering seamless experiences and real-time connections.",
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
      <body className="antialiased">{children}</body>
    </html>
  );
}
