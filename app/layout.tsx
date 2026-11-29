import type { Metadata, Viewport } from "next";
import { Dela_Gothic_One, M_PLUS_Rounded_1c } from "next/font/google";
import { DepartureBoard, Footer, Header } from "@/components/Chrome";
import "./globals.css";

const dela = Dela_Gothic_One({
  variable: "--font-dela",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const mplus = M_PLUS_Rounded_1c({
  variable: "--font-mplus",
  weight: ["500", "800"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "JTS · Jasa Tetap Serius | Jastip langsung dari Jepang",
  description:
    "Request barang dari toko di Jepang, hunter JTS cek label harganya, kamu TAKE, lalu DONE. Join grup Toys & Hobbies atau Fashion & Lifestyle.",
  icons: { icon: "/jts-logo.png" },
  openGraph: {
    title: "JTS · Jasa Tetap Serius",
    description: "Jastip langsung dari toko di Jepang. HAPPY HUNTING!",
    images: ["/jts-kaiju.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffd21f",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${dela.variable} ${mplus.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-sumi focus:px-4 focus:py-2 focus:text-card"
        >
          Lewati ke konten
        </a>
        <DepartureBoard />
        <Header />
        <main id="konten" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
