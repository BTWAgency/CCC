import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BlueprintSurfaceProps = {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  id?: string;
};

export function BlueprintSurface({
  children,
  className,
  contentClassName,
  id,
}: BlueprintSurfaceProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative border-y border-[#d5deea] bg-[#e9eef5] py-32 md:py-48",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(255,255,255,0.18),transparent_62%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(37,99,235,0.07),transparent_34%),radial-gradient(circle_at_84%_74%,rgba(30,64,175,0.05),transparent_36%)]" />
        <div
          className="absolute inset-0 opacity-[0.26]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(37,99,235,0.038) 1px, transparent 1px),
              linear-gradient(90deg, rgba(37,99,235,0.038) 1px, transparent 1px)
            `,
            backgroundSize: "28px 28px",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(15,23,42,0.6) 1px, transparent 1px),
              linear-gradient(90deg, rgba(15,23,42,0.6) 1px, transparent 1px)
            `,
            backgroundSize: "12px 12px",
          }}
        />
        <div className="absolute left-[12%] top-[24%] h-px w-36 bg-[#3b82f6]/15" />
        <div className="absolute left-[58%] top-[31%] h-px w-24 bg-[#3b82f6]/15" />
        <div className="absolute left-[74%] top-[72%] h-px w-28 bg-[#3b82f6]/12" />
        <div className="absolute left-[16%] top-[62%] h-24 w-px bg-[#3b82f6]/12" />
        <div className="absolute left-[70%] top-[56%] h-20 w-px bg-[#3b82f6]/12" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(30,64,175,0.04),transparent_58%),radial-gradient(circle_at_bottom_right,_rgba(30,64,175,0.05),transparent_54%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_56%,rgba(15,23,42,0.06)_100%)]" />
      </div>
      <div className={cn("relative z-10", contentClassName)}>{children}</div>
    </section>
  );
}
