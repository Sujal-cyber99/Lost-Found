import Link from "next/link";
import { PawPrint } from "lucide-react";

export function Logo() {
  return (
    <Link href="/" className="flex items-center space-x-2" aria-label="Back to homepage">
      <PawPrint className="h-6 w-6 text-accent" />
      <span className="font-headline text-2xl font-bold">FindersKeepers</span>
    </Link>
  );
}
