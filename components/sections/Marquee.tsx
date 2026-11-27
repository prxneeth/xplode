import Image from "next/image";
import { capabilities, clients } from "@/lib/site";
import { LogoMark } from "../ui/Logo";

/**
 * Strip under the hero. Shows client logos once `clients` in lib/site.ts is
 * filled in; until then it runs the capabilities ticker.
 */
export function Marquee() {
  const hasClients = clients.length > 0;

  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {hasClients
        ? clients.map((client) => (
            <li key={client.name} className="px-10">
              <Image
                src={client.logo}
                alt={client.name}
                width={140}
                height={48}
                className="h-10 w-auto opacity-60 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
              />
            </li>
          ))
        : capabilities.map((word) => (
            <li key={word} className="flex items-center">
              <span className="display px-8 text-3xl text-bone/85 md:text-5xl">{word}</span>
              <LogoMark className="h-5 w-auto text-volt md:h-7" />
            </li>
          ))}
    </ul>
  );

  return (
    <section
      aria-label={hasClients ? "Brands we've helped grow" : "What we do"}
      className="border-y border-line bg-carbon py-7 md:py-9"
    >
      {hasClients && (
        <p className="hud mb-6 text-center text-ash">Brands we&apos;ve helped grow</p>
      )}
      <div className="flex overflow-hidden mask-[linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
        <div className="flex animate-marquee">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  );
}
