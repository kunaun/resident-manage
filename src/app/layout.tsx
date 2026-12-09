import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Resident Manage", description: "Village resident services" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="th"><body>{children}</body></html>;
}
