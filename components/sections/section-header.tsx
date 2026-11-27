import { cn } from "@/lib/utils";

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "items-center text-center" : "items-start",
        className
      )}
    >
      {eyebrow && (
        <span className="text-[13px] text-muted-3">{eyebrow}</span>
      )}
      <h2 className="max-w-3xl text-display-2 text-foreground">{title}</h2>
      {description && (
        <p className="max-w-2xl text-[16px] leading-relaxed text-muted-1 md:text-[17px]">
          {description}
        </p>
      )}
    </div>
  );
}
