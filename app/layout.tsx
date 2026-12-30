import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pinaki Intelligence — Build anything for the web",
  description: "Design, build, code and publish professional websites from one intelligent workspace.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
