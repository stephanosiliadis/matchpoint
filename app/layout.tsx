import type { Metadata } from "next";
import "./globals.css";

import { Sidebar } from "@/components/layout/sidebar";
import { MobileNav } from "@/components/layout/mobile-nav";
import { getSettings } from "@/lib/store";

export const metadata: Metadata = {
  title: "Matchpoint — Your Tennis Career Journal",
  description:
    "A personal tennis match journal to record, analyze, and visualize your tennis career over time.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSettings();

  return (
    <html lang="en" className="h-full">
      <body className="h-full antialiased">
        <div className="flex h-full min-h-screen bg-off-white">
          <Sidebar playerName={settings.playerName} />
          <div className="flex min-h-screen flex-1 flex-col md:ml-64">
            <MobileNav playerName={settings.playerName} />
            <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
