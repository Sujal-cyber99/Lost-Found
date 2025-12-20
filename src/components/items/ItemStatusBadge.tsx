import { Badge } from "@/components/ui/badge";
import type { ItemStatus } from "@/lib/types";

type ItemStatusBadgeProps = {
  status: ItemStatus;
};

export function ItemStatusBadge({ status }: ItemStatusBadgeProps) {
  const variant =
    status === "lost"
      ? "destructive"
      : status === "found"
      ? "default"
      : "secondary";
  
  if (variant === 'default') {
      return (
        <Badge className="capitalize bg-green-500 hover:bg-green-600 text-white">
            {status}
        </Badge>
      )
  }

  return (
    <Badge variant={variant} className="capitalize">
      {status}
    </Badge>
  );
}
