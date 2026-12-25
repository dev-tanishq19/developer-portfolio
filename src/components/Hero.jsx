import { ArrowDown, ArrowUpRight } from "lucide-react";
import { site } from "../data/site";
import useReveal from "../hooks/useReveal";

export default function Hero() {
  const ref = useReveal();
  return (
    <section id="top" className="relative flex min-h-screen flex-col justify-end overflow-x-clip">
      {/* Dramatic B&W architectural backdrop */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <img
          src="/assets/images/hero-architecture.webp"
          alt=""
          loading="eager"
          fetchpriority="high"
          width={1600}
          height={1067}
          className="h-full w-full object-cover object-[70%_center]"
        />
        {/* Extra dark overlay for text readability + left-to-right fade */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#090A0C]/95 via-[#090A0C]/70 to-[#090A0C]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090A0C] via-transparent to-[#090A0C]/60" />
      </div>

      {/* Oversized name — dominant typographic element */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pt-32 pb-4 md:px-10 lg:px-16">
        <div ref={ref} className="reveal">
          <h1
            className="display-condensed leading-[0.86] text-[clamp(3.5rem,15vw,15rem)] text-[#F2F2F0] drop-shadow-[0_2px_24px_rgba(9,10,12,0.6)]"
            aria-label="Tanishq Kalra"
          >
            TANISHQ
            <br />
            <span className="text-[#80D6B0]">KALRA</span>
          </h1>
        </div>
      </div>

      {/* Lower band: meta, intro, actions */}
      <div className="relative z-10 border-t border-[#232730] bg-[#090A0C]/60 backdrop-blur-sm">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-6 py-8 md:grid-cols-12 md:px-10 md:py-10 lg:px-16">
          {/* Left: technical label */}
          <div className="md:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9299A5]">
              <span className="text-[#80D6B0]">●</span> Web Developer
            </p>
            <p className="mt-2 font-mono text-[11px] text-[#5C6370]">
              {site.name.replace(" ", "")} // Portfolio v3.0
            </p>
          </div>

          {/* Middle: intro */}
          <div className="md:col-span-5">
            <p className="max-w-md text-base leading-relaxed text-[#9299A5] md:text-lg">
              I build <span className="text-[#F2F2F0]">modern websites and web
              applications</span> — bold, fast and engineered with care.
            </p>
          </div>

          {/* Right: actions */}
          <div className="flex flex-col gap-3 md:col-span-4 md:items-end">
            <a
              href="#projects"
              className="group inline-flex w-full items-center justify-between border border-[#80D6B0] bg-[#80D6B0] px-6 py-4 font-display text-sm font-bold uppercase tracking-wide text-[#090A0C] transition-all hover:bg-transparent hover:text-[#80D6B0] md:w-auto"
              style={{ fontStretch: "80%" }}
            >
              Explore my work
              <ArrowDown size={16} className="transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="group inline-flex w-full items-center justify-between border border-[#232730] px-6 py-4 font-display text-sm font-bold uppercase tracking-wide text-[#F2F2F0] transition-colors hover:border-[#80D6B0]/50 md:w-auto"
              style={{ fontStretch: "80%" }}
            >
              Contact me
              <ArrowUpRight size={16} className="text-[#9299A5] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#80D6B0]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
