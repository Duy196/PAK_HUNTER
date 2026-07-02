import type { Metadata } from "next";
import { Cormorant, EB_Garamond } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { SERVER_NAME, SERVER_TAGLINE } from "@/lib/config";
import NavAuthStatus from "@/components/nav-auth-status";

const cormorant = Cormorant({
  variable: "--font-cormorant",
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700"],
});

const garamond = EB_Garamond({
  variable: "--font-garamond",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: `${SERVER_NAME} — ${SERVER_TAGLINE}`,
  description: `${SERVER_NAME}: máy chủ Minecraft trung cổ với sinh tồn nhập vai, xây dựng sáng tạo, PvP phe phái và cốt truyện xuyên suốt.`,
};

const NAV_LINKS = [
  { href: "/", label: "Trang Chủ" },
  { href: "/luat-lang", label: "Luật Làng" },
  { href: "/trang-thai", label: "Trạng Thái" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${cormorant.variable} ${garamond.variable} h-full antialiased`}
    >
      <body className="bg-castle min-h-full flex flex-col text-parchment">
        <header className="sticky top-0 z-40 border-b border-gold/25 bg-night/90 backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-6 py-4">
            <Link
              href="/"
              className="font-display text-2xl font-semibold tracking-wide text-gold-bright"
            >
              {SERVER_NAME}
            </Link>
            <nav className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-display text-lg tracking-wide text-parchment/85 transition hover:text-gold-bright"
                >
                  {link.label}
                </Link>
              ))}
              <NavAuthStatus />
            </nav>
          </div>
        </header>

        <main className="flex flex-1 flex-col">{children}</main>

        <footer className="border-t border-gold/20 bg-night-deep">
          <div className="mx-auto max-w-6xl px-6 py-10 text-center">
            <p className="ornate-divider font-display text-sm uppercase tracking-[0.3em] text-gold/80">
              {SERVER_NAME}
            </p>
            <p className="mt-4 text-sm text-parchment/60">
              © {new Date().getFullYear()} {SERVER_NAME}. Một vương quốc do
              cộng đồng dựng xây.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
