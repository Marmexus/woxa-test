import { cn } from "@/lib/utils";
import Link from "next/link";

export default function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "bg-primary text-white rounded-md w-10 h-10 flex items-center justify-center",
        className,
      )}
    >
      W
    </Link>
  );
}
