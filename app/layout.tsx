import type { Metadata } from "next";
import { Raleway } from "next/font/google";
import "./globals.css";

// Variable font: every weight (100–900) ships in one file.
const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Sophie Wargo — UX Engineer",
    template: "%s · Sophie Wargo",
  },
  description:
    "UX Engineer working across design systems, component libraries, Figma and AI — and building thoughtful websites for clients.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={raleway.variable}>
      <body>{children}</body>
    </html>
  );
}
