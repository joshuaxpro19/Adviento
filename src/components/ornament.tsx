import { cn } from "@/lib/cn";

export function StarMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn("h-3 w-3", className)}
    >
      <path
        d="M12 0c.72 6.2 4.8 10.28 12 12-7.2 1.72-11.28 5.8-12 12-.72-6.2-4.8-10.28-12-12C7.2 10.28 11.28 6.2 12 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Ornament({
  label,
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-3 text-gold", className)}>
      <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold/70 sm:w-16" />
      {label ? (
        <span className="text-[0.6rem] font-medium uppercase tracking-[0.34em] text-burgundy/75">
          {label}
        </span>
      ) : (
        <StarMark className="h-2.5 w-2.5 text-gold" />
      )}
      <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold/70 sm:w-16" />
    </div>
  );
}
