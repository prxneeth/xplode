// Stand-in mark drawn to match the brand artwork. Swap for the final logo SVG.
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 32" fill="none" aria-hidden className={className}>
      <path
        d="M2 3h9l5 8 5-8h9l-9.5 13L30 29h-9l-5-8-5 8H2l9.5-13L2 3Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path d="M16 13.2 18 16l-2 2.8L14 16l2-2.8Z" fill="currentColor" />
      <path d="M32 1h3v3h-3zM36 5h3v3h-3zM32.5 8h2v2h-2zM37 1h2v2h-2z" fill="currentColor" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-7 w-auto text-volt" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.05rem] font-bold tracking-[0.14em] text-bone">
          XPLODE
        </span>
        <span className="font-display mt-1 text-[0.5rem] font-semibold tracking-[0.42em] text-volt">
          CREATIVE LABS
        </span>
      </span>
    </span>
  );
}
