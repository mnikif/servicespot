import { HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padded?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ padded = true, className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "bg-slate-800 border border-slate-700 rounded-2xl shadow-sm",
        padded && "p-4",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
);
Card.displayName = "Card";
