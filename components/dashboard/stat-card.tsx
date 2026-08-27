import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: "win" | "loss" | "default";
}) {
  return (
    <div className="rounded-lg border border-border bg-white p-4 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-medium-gray">
        {label}
      </p>
      <p
        className={cn(
          "font-stat mt-1.5 text-2xl font-bold text-atp-navy",
          accent === "win" && "text-win",
          accent === "loss" && "text-loss"
        )}
      >
        {value}
      </p>
    </div>
  );
}
