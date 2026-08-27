import type { ReactNode } from "react";

export function PageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-atp-navy">{title}</h1>
        {description && <p className="mt-1 text-sm text-medium-gray">{description}</p>}
      </div>
      {action}
    </div>
  );
}
