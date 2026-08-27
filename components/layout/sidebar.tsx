"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Plus } from "lucide-react";

import { NAV_ITEMS } from "./nav-items";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";

export function Sidebar({ playerName }: { playerName: string }) {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 shrink-0 flex-col bg-atp-navy md:flex">
      <div className="flex h-16 items-center border-b border-white/10 px-6">
        <Link href="/">
          <Logo />
        </Link>
      </div>

      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4">
        {NAV_ITEMS.map((item) => {
          const isActive =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-white/70 transition-colors hover:bg-white/5 hover:text-white",
                isActive && "bg-atp-light-blue/15 text-white"
              )}
            >
              <Icon
                className={cn("h-4 w-4", isActive && "text-tennis-ball")}
                strokeWidth={2}
              />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-3">
        <Link
          href="/matches/new"
          className="flex items-center justify-center gap-2 rounded-md bg-tennis-ball px-3 py-2.5 text-sm font-semibold text-atp-navy transition-colors hover:bg-tennis-ball-dark"
        >
          <Plus className="h-4 w-4" strokeWidth={2.5} />
          Add Match
        </Link>
      </div>

      <div className="flex items-center gap-3 border-t border-white/10 px-4 py-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-atp-dark-blue text-xs font-semibold text-white">
          {playerName.slice(0, 1).toUpperCase() || "P"}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-white">{playerName}</p>
          <p className="text-xs text-white/50">Your career journal</p>
        </div>
      </div>
    </aside>
  );
}
