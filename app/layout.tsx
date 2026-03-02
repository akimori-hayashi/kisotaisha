import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "基礎代謝・消費カロリー計算ツール",
  description:
    "Harris-Benedict式を使用して基礎代謝量（BMR）と1日の総消費カロリー（TDEE）を計算します。BMIや適正体重も表示します。",
  keywords: ["基礎代謝", "消費カロリー", "BMR", "TDEE", "BMI", "ダイエット", "健康"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
