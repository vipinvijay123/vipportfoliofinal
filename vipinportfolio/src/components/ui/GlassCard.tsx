import { cn } from "@/lib/utils";
import { ReactNode } from "react";

export default function GlassCard({
  children,
  className,
  hoverGlow = true,
}: {
  children: ReactNode;
  className?: string;
  hoverGlow?: boolean;
}) {
  return (
    <div
      className={cn(
        "glass gradient-border rounded-2xl p-6 transition-all duration-500",
        hoverGlow && "hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(138,99,248,0.15)]",
        className
      )}
    >
      {children}
    </div>
  );
}
