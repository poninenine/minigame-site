import type { Metadata } from "next";
import type { ReactNode } from "react";

import "@/app/globals.css";

export const metadata: Metadata = {
  title: {
    default: "Neon Riot Arcade",
    template: "%s | Neon Riot Arcade"
  },
  description:
    "A retro punk Next.js arcade: handmade experiments, classic game remixes, and quick playable prototypes.",
  keywords: ["Next.js", "arcade", "indie games", "retro punk", "snake", "pong"]
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
