import { Geist_Mono } from "next/font/google";

import "./insights.css";

const insightMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-insight-mono",
  display: "swap",
});

export default function InsightsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={`insight-shell ${insightMono.variable}`}>{children}</div>
  );
}
