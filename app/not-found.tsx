import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <p className="text-6xl font-bold text-atp-navy">404</p>
      <h1 className="mt-2 text-lg font-semibold text-charcoal">Page not found</h1>
      <p className="mt-1 text-sm text-medium-gray">
        We couldn&apos;t find what you were looking for.
      </p>
      <Button asChild variant="accent" className="mt-6">
        <Link href="/">Back to Dashboard</Link>
      </Button>
    </div>
  );
}
