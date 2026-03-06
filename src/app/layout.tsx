import type { Metadata } from "next";
import { Inter, Michroma } from "next/font/google";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const michroma = Michroma({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-michroma",
});


export const metadata: Metadata = {
  title: "Futuristic Developer Portfolio",
  description: "Crafting Futuristic Web Experiences with Next.js, Three.js, GSAP, and Framer Motion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${michroma.variable} font-sans antialiased bg-background text-foreground`}
      >
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
