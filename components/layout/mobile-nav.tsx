"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Plus } from "lucide-react";

import { NAV_ITEMS } from "./nav-items";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function MobileNav({ playerName }: { playerName: string }) {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  return (
    <header className="flex h-14 items-center justify-between border-b border-atp-dark-blue bg-atp-navy px-4 md:hidden">
      <Link href="/" className="flex items-center">
        <Logo />
      </Link>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <button
            aria-label="Open navigation"
            className="flex h-9 w-9 items-center justify-center rounded-md text-white/80 hover:bg-white/10"
          >
            <Menu className="h-5 w-5" />
          </button>
        </SheetTrigger>
        <SheetContent side="left" className="flex flex-col p-0">
          <div className="flex h-14 items-center border-b border-white/10 px-4">
            <Logo />
          </div>
          <nav className="flex flex-1 flex-col gap-1 p-3">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-white/70 hover:bg-white/5 hover:text-white",
                    isActive && "bg-atp-light-blue/15 text-white"
                  )}
                >
                  <Icon className={cn("h-4 w-4", isActive && "text-tennis-ball")} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="border-t border-white/10 p-3">
            <Link
              href="/matches/new"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 rounded-md bg-tennis-ball px-3 py-2.5 text-sm font-semibold text-atp-navy hover:bg-tennis-ball-dark"
            >
              <Plus className="h-4 w-4" strokeWidth={2.5} />
              Add Match
            </Link>
          </div>
          <div className="border-t border-white/10 px-4 py-4 text-sm text-white/60">
            Signed in as <span className="font-medium text-white">{playerName}</span>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
