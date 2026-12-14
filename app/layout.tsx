import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "David Osinnowo — Software Engineer",
  description:
    "Portfolio of David Osinnowo, a Lagos-based software engineer building web apps, mobile experiences and backend systems.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
