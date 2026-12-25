import { ArrowUpRight } from "lucide-react";
import { services } from "../data/site";
import SectionHeader from "./SectionHeader";
import useReveal from "../hooks/useReveal";

export default function Services() {
  const ref = useReveal();
  return (
    <section id="services" className="border-t border-[#232730]">
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 md:py-36 lg:px-16">
        <SectionHeader index="04" label="Services" />

        <div ref={ref} className="reveal">
          <h2 className="display-condensed mb-16 text-[clamp(2rem,6vw,5.5rem)] text-[#F2F2F0] md:mb-24">
            What I can
            <br />
            <span className="text-[#80D6B0]">build for you.</span>
          </h2>

          <div className="grid gap-px overflow-hidden border border-[#232730] bg-[#232730] sm:grid-cols-2">
            {services.map((service, idx) => (
              <a
                key={service.title}
                href="#contact"
                className="group flex flex-col justify-between gap-10 bg-[#090A0C] p-8 transition-colors hover:bg-[#15171B] md:p-12"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[10px] text-[#5C6370]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[10px] text-[#5C6370]">
                    svc
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#F2F2F0] transition-colors group-hover:text-[#80D6B0] md:text-3xl">
                    {service.title}
                  </h3>
                  <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9299A5]">
                    {service.description}
                  </p>
                </div>

                <span className="inline-flex items-center gap-2 font-mono text-xs text-[#5C6370] transition-colors group-hover:text-[#80D6B0]">
                  Enquire
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
