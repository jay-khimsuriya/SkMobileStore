import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Buy Latest Mobile Phones, Electronics & Mobile Accessories – 30-Min Delivery | Poojara Telecom",
  description: "Shop top-brand Mobile Phones, Smartphones, Electronics, ACs & Mobile Accessories online. Enjoy 30-min delivery from your nearest Poojara Telecom store.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Nunito+Sans:ital,opsz,wght@0,6..12,300..900;1,6..12,300..900&family=Poppins:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-gray-900 font-nunito antialiased selection:bg-orange-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
