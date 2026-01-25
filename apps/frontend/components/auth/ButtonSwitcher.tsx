"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function ButtonSwitcher() {
  const pathname = usePathname();
  return (
    <div className="pt-7 lg:pt-0 flex justify-center">
      <Link
        href="/login"
        className={cn(
          "flex-1 text-center py-2 rounded-l-xs",
          pathname === "/login"
            ? "bg-primary text-primary-foreground hover:bg-primary/90"
            : "bg-secondary text-secondary-foreground hover:bg-secondary/80 border",
        )}
      >
        Login
      </Link>
      <Link
        href="/register"
        className={cn(
          "flex-1 text-center py-2 rounded-r-xs",
          pathname === "/register"
            ? "bg-primary text-primary-foreground hover:bg-primary/90"
            : "bg-secondary text-secondary-foreground hover:bg-secondary/80 border",
        )}
      >
        Register
      </Link>
    </div>
  );
}
