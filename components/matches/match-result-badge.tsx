import { Badge } from "@/components/ui/badge";
import type { MatchResult } from "@/lib/types";
import { cn } from "@/lib/utils";

export function MatchResultBadge({
  result,
  isWalkover,
  className,
}: {
  result: MatchResult;
  isWalkover?: boolean;
  className?: string;
}) {
  if (result === "WIN") {
    return (
      <Badge variant="win" className={cn(className)}>
        W{isWalkover && <span className="opacity-70">&nbsp;· WO</span>}
      </Badge>
    );
  }
  if (result === "LOSS") {
    return (
      <Badge variant="loss" className={cn(className)}>
        L{isWalkover && <span className="opacity-70">&nbsp;· WO</span>}
      </Badge>
    );
  }
  return (
    <Badge variant="incomplete" className={cn(className)}>
      INC
    </Badge>
  );
}
