import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Osinnowo David Adewale | Software Engineer in Lagos, Nigeria",
  description:
    "Hire Osinnowo David Adewale, a Lagos-based software engineer building React and React Native apps, TypeScript web products, Node.js APIs and mobile experiences. Open to remote roles, contracts and relocation.",
  applicationName: "Osinnowo David Adewale — Portfolio",
  keywords: [
    "Osinnowo David Adewale",
    "David Osinnowo",
    "software engineer in Lagos",
    "Lagos software developer",
    "React developer",
    "React Native developer",
    "full stack developer",
    "TypeScript developer",
    "Node.js developer",
    "remote software engineer",
  ],
  openGraph: {
    title: "Osinnowo David Adewale | Software Engineer",
    description:
      "Lagos-based software engineer building React, React Native and Node.js products. Available for remote roles, contracts and relocation.",
    siteName: "Osinnowo David Adewale — Portfolio",
    locale: "en_NG",
    type: "website",
    images: [
      {
        url: "/david.jpeg",
        width: 809,
        height: 1080,
        alt: "Osinnowo David Adewale, software engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Osinnowo David Adewale | Software Engineer",
    description:
      "Lagos-based software engineer building web apps, mobile apps and backend systems.",
    images: ["/david.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
