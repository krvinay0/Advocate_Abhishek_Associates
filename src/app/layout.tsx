import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Advocate Abhishek & Associates | Legal Services in Gaya, Aurangabad & Patna, (Our Legal Services & Professional Network now extend across India)",
  description:
    "Advocate Abhishek Kumar & Associates — specialists in Criminal, Civil, Matrimonial, Corporate, Revenue & Administrative matters. Serving District Court & High Court across Gaya Ji, Aurangabad and Patna.",
  keywords: [
    "Advocate Abhishek",
    "Lawyer Gaya",
    "Lawyer Patna",
    "Lawyer Aurangabad",
    "High Court Lawyer Patna",
    "Matrimonial Lawyer",
    "Criminal Lawyer Bihar",
    "Civil Lawyer Bihar",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
