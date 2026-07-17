import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "AI Mock Data Generator", description: "Sinh mock data chuẩn schema bằng AI." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="vi"><body>{children}</body></html>; }
