"use client";

import Image from "next/image";

type LogoItem = {
  id: string;
  name: string;
  src: string;
  width: number;
  height: number;
  className: string;
  label?: string;
  sublabel?: string;
};

const logos: LogoItem[] = [
  {
    id: "hackerone",
    name: "HackerOne",
    src: "/assets/logos/hackerone.png",
    width: 140,
    height: 31,
    className: "h-5 sm:h-7 w-auto"
  },
  {
    id: "intigriti",
    name: "Intigriti",
    src: "/assets/logos/intigriti.png",
    width: 38,
    height: 34,
    className: "h-6 sm:h-8 w-auto",
    label: "INTIGRITI"
  },
  {
    id: "nvidia",
    name: "NVIDIA",
    src: "/assets/logos/nvidia.png",
    width: 48,
    height: 38,
    className: "h-7 sm:h-10 w-auto"
  },
  {
    id: "wordpress",
    name: "WordPress",
    src: "/assets/logos/wordpress.png",
    width: 34,
    height: 34,
    className: "h-6 sm:h-8 w-auto",
    label: "WordPress"
  },
  {
    id: "code-runners",
    name: "Code Runners Technologies Pvt. Ltd.",
    src: "/assets/logos/code-runners.png",
    width: 82,
    height: 44,
    className: "h-8 sm:h-11 w-auto"
  },
  {
    id: "nepal-police",
    name: "Nepal Police",
    src: "/assets/logos/nepal-police.png",
    width: 38,
    height: 38,
    className: "h-8 sm:h-10 w-auto",
    label: "NEPAL POLICE",
    sublabel: "HACKATHON 2083"
  }
];

function LogoEntry({ logo, decorative = false }: { logo: LogoItem; decorative?: boolean }) {
  return (
    <div
      className="flex shrink-0 items-center gap-2.5 sm:gap-3 opacity-60 transition-opacity duration-300 hover:opacity-100 select-none"
      aria-hidden={decorative || undefined}
    >
      <Image
        src={logo.src}
        alt={decorative ? "" : `${logo.name} logo`}
        width={logo.width}
        height={logo.height}
        className={`${logo.className} object-contain`}
        unoptimized
      />
      {(logo.label || logo.sublabel) && (
        <div className="flex flex-col leading-none">
          {logo.label && (
            <span
              className={
                logo.id === "wordpress"
                  ? "font-display text-lg sm:text-xl font-semibold tracking-tight text-white"
                  : "font-mono text-xs sm:text-sm font-semibold tracking-[0.18em] text-white"
              }
            >
              {logo.label}
            </span>
          )}
          {logo.sublabel && (
            <span className="mt-1 font-mono text-[8px] sm:text-[8.5px] uppercase tracking-[0.2em] text-[var(--gold)]/85">
              {logo.sublabel}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export function TrustedMarquee() {
  return (
    <section
      aria-label="Trusted by and recognized across"
      className="relative z-10 bg-transparent border-y border-white/[0.08] py-8 sm:py-10 overflow-hidden"
    >
      <p className="mb-6 sm:mb-7 text-center font-mono text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.28em] text-white/45 px-4">
        Trusted By &amp; Recognized Across
      </p>

      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] sm:[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max items-center animate-logo-marquee will-change-transform">
          <div className="flex shrink-0 items-center gap-8 sm:gap-14 lg:gap-20 pr-8 sm:pr-14 lg:pr-20">
            {logos.map((logo) => (
              <LogoEntry key={logo.id} logo={logo} />
            ))}
          </div>
          <div className="flex shrink-0 items-center gap-8 sm:gap-14 lg:gap-20 pr-8 sm:pr-14 lg:pr-20" aria-hidden="true">
            {logos.map((logo) => (
              <LogoEntry key={`dup-${logo.id}`} logo={logo} decorative />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
