import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

export function EmptyState({
  icon: Icon,
  title,
  description,
  actionHref,
  actionLabel,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-white px-6 py-16 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-off-white">
        <Icon className="h-7 w-7 text-atp-light-blue" />
      </div>
      <h3 className="text-lg font-bold text-atp-navy">{title}</h3>
      <p className="mt-1.5 max-w-sm text-sm text-medium-gray">{description}</p>
      {actionHref && actionLabel && (
        <Button asChild variant="accent" className="mt-5">
          <Link href={actionHref}>
            <Plus className="h-4 w-4" />
            {actionLabel}
          </Link>
        </Button>
      )}
    </div>
  );
}
