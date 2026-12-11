export function ImagePlaceholder({
  label,
  image,
  ratio = "4 / 3",
  className = "",
}: {
  label: string;
  ratio?: string;
  className?: string;
  image?: string;
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-md border hairline bg-muted ${className}`}
      style={{ aspectRatio: ratio }}
      aria-label={`${label} preview placeholder`}
      role="img"
    >
      {image ? (
        <>
          <img
            src={image}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
          />
          {/* Legibility gradient + shine sweep on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/35 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
          <div
            aria-hidden
            className="shine-sweep pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
          />
        </>
      ) : (
        <svg
          className="absolute inset-0 h-full w-full text-foreground/10"
          preserveAspectRatio="none"
          viewBox="0 0 100 100"
          aria-hidden
        >
          <line x1="0" y1="0" x2="100" y2="100" stroke="currentColor" strokeWidth="0.3" />
          <line x1="100" y1="0" x2="0" y2="100" stroke="currentColor" strokeWidth="0.3" />
        </svg>
      )}
      <div className="absolute inset-0 flex flex-col justify-between p-5">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground"></div>
        <div>
          <p className={`font-display text-2xl font-medium transition-transform duration-500 ease-out group-hover:-translate-y-1 md:text-4xl ${image ? "text-paper" : "text-foreground/80"}`}>
            {label}
          </p>
        </div>
      </div>
    </div>
  );
}
