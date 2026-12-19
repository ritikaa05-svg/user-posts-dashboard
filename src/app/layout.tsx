import type { Metadata } from "next";
import "./global.css";

export const metadata: Metadata = {
  title: "User & Posts Dashboard",
  description: "Browse users and their posts",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}