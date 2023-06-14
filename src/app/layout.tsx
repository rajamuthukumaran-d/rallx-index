import "./globals.css";
import { Inter } from "next/font/google";
import { library } from "@fortawesome/fontawesome-svg-core";
import { fas } from "@fortawesome/free-solid-svg-icons";

library.add(fas);

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Rallx Index",
  description: "Server homepage",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/icon.png"></link>
        <meta name="theme-color" content="#3E0055" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
