import type { Metadata } from "next";
import { Fraunces, DM_Sans, Noto_Sans_Bengali } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const heading = Fraunces({ variable: "--font-heading", subsets: ["latin"] });
const body = DM_Sans({ variable: "--font-body", subsets: ["latin"] });
const bangla = Noto_Sans_Bengali({ variable: "--font-bangla", subsets: ["bengali"] });

export const metadata: Metadata = {
  title: { default: "KrishiHaat | Pre-order the harvest, straight from the farmer", template: "%s | KrishiHaat" },
  description:
    "Buy mango, lychee, rice, honey and fish directly from verified farmer groups in Bangladesh before the harvest is picked.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable} ${bangla.variable}`} suppressHydrationWarning>
      <head>
        {/* Runs before paint so the saved theme never flashes. */}
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}` }} />
      </head>
      <body className="flex min-h-screen flex-col antialiased">
        {children}
        <Toaster position="top-right" richColors closeButton />
      </body>
    </html>
  );
}
