import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mock Test Together",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`h-full antialiased`}
    >
      <body className="w-screen h-screen flex flex-col">{children}</body>
    </html>
  );
}
