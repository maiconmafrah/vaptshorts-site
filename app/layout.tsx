import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vaptshorts | Privacidade e termos de uso",
  description: "Política de privacidade e termos de uso oficiais do Vaptshorts.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
