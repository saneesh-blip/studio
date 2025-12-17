import type { SVGProps } from "react";
import { cn } from "@/lib/utils";

export function Logo({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <svg
        role="img"
        aria-label="ShowSeek Logo"
        width="32"
        height="32"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
        className="text-primary"
      >
        <path
          fill="currentColor"
          d="M50 0C22.38 0 0 22.38 0 50s22.38 50 50 50 50-22.38 50-50S77.62 0 50 0zm0 85c-19.33 0-35-15.67-35-35S30.67 15 50 15s35 15.67 35 35-15.67 35-35 35z"
        />
        <path
          fill="currentColor"
          d="M62.5 50L43.75 37.5v25L62.5 50z"
        />
      </svg>
      <span className="text-2xl font-bold font-headline text-foreground hidden md:inline-block">
        ShowSeek
      </span>
    </div>
  );
}
