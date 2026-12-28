import "./globals.css";
import type { Metadata } from "next";
import c from "@/data/content.json";
import Theme from "@/components/Theme";

const title = `${c.profil.nama} | Portofolio`;
export const metadata: Metadata = {
  title, description: c.profil.headline,
  openGraph: { title, description: c.profil.headline, type: "website" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body><main className="mx-auto max-w-5xl px-4 sm:px-8 py-6"><Theme />{children}</main></body>
    </html>
  );
}
