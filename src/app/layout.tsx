import type { Metadata } from "next";
import { Space_Grotesk, Inter, Poppins, Josefin_Sans } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const josefinSans = Josefin_Sans({
  variable: "--font-josefin",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Siva Sai Raju — AI & Data Science Engineer",
  description:
    "Portfolio of Chamarthi Venkata Siva Sai Raju — Artificial Intelligence & Data Science student and engineer specializing in Machine Learning, Deep Learning, Big Data Analytics, and Software Development.",
  keywords: [
    "Siva Sai Raju",
    "Chamarthi Venkata Siva Sai Raju",
    "AI Engineer",
    "Data Science",
    "Machine Learning",
    "Deep Learning",
    "Python",
    "TensorFlow",
    "Apache Spark",
    "AWS",
    "Amrita Vishwa Vidyapeetam",
    "Portfolio",
  ],
  authors: [{ name: "Chamarthi Venkata Siva Sai Raju" }],
  openGraph: {
    title: "Siva Sai Raju — AI & Data Science Engineer",
    description:
      "Artificial Intelligence & Data Science portfolio of Chamarthi Venkata Siva Sai Raju.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Siva Sai Raju — AI & Data Science Engineer",
    description:
      "Artificial Intelligence & Data Science portfolio of Chamarthi Venkata Siva Sai Raju.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${poppins.variable} ${josefinSans.variable} antialiased`}
    >
      <body className="min-h-screen bg-void text-cloud overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
