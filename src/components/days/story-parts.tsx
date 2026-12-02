export function StorySectionLabel({ children }: { children: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-7 bg-gradient-to-r from-transparent to-gold/60" />
      <span className="text-[0.5rem] font-medium uppercase tracking-[0.3em] text-forest/55">
        {children}
      </span>
      <span className="h-px flex-1 bg-gradient-to-l from-gold/25 to-transparent" />
    </div>
  );
}
