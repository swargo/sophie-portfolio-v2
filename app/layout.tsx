import type { Metadata } from "next";
import { Raleway } from "next/font/google";
import { MotionToggle } from "@/components/molecules/MotionToggle";
import { motionPreferenceScript } from "@/hooks/motion";
import "./globals.css";

// Variable font: every weight (100 to 900) ships in one file.
const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Sophie Wargo | UX Engineer",
    template: "%s · Sophie Wargo",
  },
  description:
    "UX Engineer working across design systems, component libraries, Figma, and AI, who also builds thoughtful websites for clients.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={raleway.variable}
      // Lets Next.js skip smooth scrolling during route changes.
      data-scroll-behavior="smooth"
      // The head script may set data-motion before React hydrates.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionPreferenceScript }} />
      </head>
      <body>
        {children}
        <MotionToggle />
      </body>
    </html>
  );
}
