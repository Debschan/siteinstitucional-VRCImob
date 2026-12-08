import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  as?: "h1" | "h2";
  id?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  as: Heading = "h2",
  id,
  className,
}: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p
          className={cn(
            "mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em]",
            dark ? "text-tech" : "text-brand",
          )}
        >
          <span aria-hidden className={cn("h-px w-6", dark ? "bg-tech" : "bg-brand")} />
          {eyebrow}
        </p>
      )}
      <Heading
        id={id}
        className={cn(
          "text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]",
          dark ? "text-white" : "text-navy",
        )}
      >
        {title}
      </Heading>
      {description && (
        <p className={cn("mt-5 text-pretty text-base leading-relaxed sm:text-lg", dark ? "text-slate-300" : "text-muted")}>
          {description}
        </p>
      )}
    </div>
  );
}
