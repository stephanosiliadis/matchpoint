import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <span className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-tennis-ball">
        <span className="absolute inset-0 rounded-full border-t border-atp-navy/20" />
        <span className="h-full w-px bg-atp-navy/25" />
      </span>
      <span className="text-lg font-extrabold tracking-tight text-white">
        MATCH<span className="text-tennis-ball">POINT</span>
      </span>
    </div>
  );
}
