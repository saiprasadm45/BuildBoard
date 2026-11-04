import type { Metadata } from "next";
import { Outfit, Eczar, Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/common/header";
import { cn } from "@/lib/utils";
import Footer from "@/components/common/footer";
import { ClerkProvider } from "@clerk/nextjs";

const outfit = Outfit({
  variable: "--font-inter",
  subsets: ["latin"],
});

const eczar = Eczar({
  variable: "--font-eczar",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "BuildBoard - Share Your Creations, Discover New Launches",
  description:
    "A community platform for creators to showcase their apps, AI tools, SaaS products, and creative projects. Authentic launches, real builders, genuine feedback.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html
        lang="en"
        className={cn("h-full", "antialiased", outfit.variable, eczar.variable, poppins.variable)}
      >
        <body className="min-h-full flex flex-col">
          <Header />
          <main className="grow">
             {children}
          </main>
          <Footer />
        </body>
      </html>
    </ClerkProvider>
  );
}
