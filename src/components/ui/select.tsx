import * as React from "react";
import { cn } from "@/lib/utils";

const Select = ({
  children,
  value,
  onChange,
  className,
}: {
  children: React.ReactNode;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  className?: string;
}) => (
  <select
    value={value}
    onChange={onChange}
    className={cn(
      "flex h-9 rounded-lg border border-border bg-white px-3 py-1 text-[13px] text-foreground shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer appearance-none",
      className
    )}
  >
    {children}
  </select>
);

export { Select };
