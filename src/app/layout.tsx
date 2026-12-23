import type { Metadata, Viewport } from "next";
import { Noto_Serif_Bengali } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

// A print style serif, close to what Bangla newspapers use, to sit beside Times New Roman.
const bangla = Noto_Serif_Bengali({ variable: "--font-bangla", subsets: ["bengali"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: { default: "KrishiHaat | Pre-order the harvest, straight from the farmer", template: "%s | KrishiHaat" },
  description:
    "Buy mango, lychee, rice, honey and fish directly from verified farmer groups in Bangladesh before the harvest is picked.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf7ef" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1a14" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={bangla.variable} suppressHydrationWarning>
      <head>
        {/* Runs before paint so the saved theme never flashes. */}
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}` }} />
      </head>
      <body className="flex min-h-screen flex-col antialiased">
        {children}
        {/* Offset below the 4rem navbar so a toast never covers the bell or the profile menu. */}
        <Toaster position="top-right" richColors closeButton offset={{ top: 76, right: 16 }} mobileOffset={{ top: 72, left: 12, right: 12 }} />
      </body>
    </html>
  );
}
