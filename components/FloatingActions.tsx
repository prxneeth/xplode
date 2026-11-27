import { site } from "@/lib/site";

// Generic chat glyph; swap for the official WhatsApp mark when wiring numbers.
const WhatsAppIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
    <path
      d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M8.5 12h.01M12 12h.01M15.5 12h.01"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </svg>
);
//
/**
 * Sticky WhatsApp button (all sizes) and the mobile bottom bar:
 * Call · WhatsApp · Get a Quote. Call and WhatsApp appear once the numbers
 * are set in lib/site.ts.
 */
export function FloatingActions() {
  const tel = site.phone ? `tel:${site.phone.replace(/\s/g, "")}` : null;
  const wa = site.whatsapp ? `https://wa.me/${site.whatsapp}` : null;

  return (
    <>
      {wa && (
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="fixed right-6 bottom-6 z-40 hidden h-14 w-14 place-items-center rounded-full bg-volt text-void shadow-[0_0_30px_-6px_var(--color-volt)] transition-transform hover:scale-110 md:grid"
        >
          <WhatsAppIcon className="h-7 w-7" />
        </a>
      )}

      <nav
        aria-label="Quick contact"
        className="hud fixed inset-x-0 bottom-0 z-40 flex border-t border-bone/10 bg-void/85 backdrop-blur-xl md:hidden"
      >
        {tel && (
          <a
            href={tel}
            className="grid min-h-14 flex-1 place-items-center border-r border-bone/10 text-bone"
          >
            Call
          </a>
        )}
        {wa && (
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-14 flex-1 items-center justify-center gap-2 border-r border-bone/10 text-bone"
          >
            <WhatsAppIcon className="h-4 w-4 text-volt" />
            WhatsApp
          </a>
        )}
        <a
          href="#contact"
          className="grid min-h-14 flex-1 place-items-center bg-volt text-void"
        >
          Get a Quote
        </a>
      </nav>
    </>
  );
}
