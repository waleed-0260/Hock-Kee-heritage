import { cn } from "@/lib/utils";

export function SectionHeading({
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
    <div className={cn(align === "center" && "text-center", className)}>
      {eyebrow && (
        <p className="mb-3 text-xs font-medium tracking-[0.2em] text-hockkee-sepia uppercase">
          {eyebrow}
        </p>
      )}
      <h2 className="font-heading text-3xl leading-tight text-hockkee-charcoal sm:text-4xl">
        {title}
      </h2>
      <div
        className={cn(
          "mt-4 h-px w-16 bg-hockkee-kaya",
          align === "center" && "mx-auto"
        )}
      />
      {description && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-hockkee-charcoal/75">
          {description}
        </p>
      )}
    </div>
  );
}
