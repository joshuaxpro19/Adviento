import { cn } from "@/lib/cn";

type ReasonCardProps = {
  number: number;
  title: string;
  paragraphs: string[];
  featured?: boolean;
};

export function ReasonCard({
  number,
  title,
  paragraphs,
  featured = false,
}: ReasonCardProps) {
  return (
    <article
      className={cn(
        "relative overflow-hidden rounded-[20px] border px-4 py-4 shadow-soft sm:px-6 sm:py-5",
        featured
          ? "border-gold/55 bg-burgundy text-cream"
          : "border-gold/35 bg-cream/60",
      )}
    >
      {featured ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(120% 90% at 10% 0%, rgba(213, 174, 114, 0.2), transparent 55%)",
          }}
        />
      ) : null}

      <div className="relative flex items-start gap-3.5 sm:gap-4">
        <div
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border font-display text-xl leading-none sm:h-12 sm:w-12 sm:text-2xl",
            featured
              ? "border-gold/60 bg-gold/10 text-gold"
              : "border-gold/45 bg-cream/80 text-burgundy",
          )}
        >
          {String(number).padStart(2, "0")}
        </div>

        <div className="min-w-0">
          <h2
            className={cn(
              "font-display text-[1.08rem] leading-tight sm:text-xl",
              featured ? "text-cream" : "text-burgundy",
            )}
          >
            {title}
          </h2>
          <div
            className={cn(
              "mt-2 space-y-2.5 text-[0.93rem] leading-[1.75] sm:text-[0.97rem]",
              featured ? "text-cream/85" : "text-espresso/80",
            )}
          >
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
