import { skills } from "../data/site";
import SectionHeader from "./SectionHeader";
import useReveal from "../hooks/useReveal";

export default function Skills() {
  const ref = useReveal();
  return (
    <section id="skills" className="border-t border-[#232730]">
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 md:py-36 lg:px-16">
        <SectionHeader index="02" label="Skills" />

        <div ref={ref} className="reveal">
          {/* Editorial heading */}
          <h2 className="display-condensed mb-16 text-[clamp(2rem,6vw,5.5rem)] text-[#F2F2F0] md:mb-24">
            Technical
            <br />
            <span className="text-[#80D6B0]">arsenal.</span>
          </h2>

          {/* Grid */}
          <div className="grid gap-px overflow-hidden border border-[#232730] bg-[#232730] md:grid-cols-3">
            {skills.map((group, idx) => (
              <div
                key={group.title}
                className="group flex flex-col bg-[#090A0C] p-8 transition-colors hover:bg-[#15171B] md:p-10"
              >
                <div className="flex items-baseline justify-between border-b border-[#232730] pb-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5C6370]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[10px] text-[#5C6370]">
                    {String(group.items.length).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-8 font-display text-2xl font-bold uppercase tracking-tight text-[#F2F2F0] transition-colors group-hover:text-[#80D6B0]">
                  {group.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#9299A5]">
                  {group.description}
                </p>

                {/* Skills as bold type list */}
                <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-3">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="font-display text-sm font-bold uppercase tracking-tight text-[#9299A5] transition-colors group-hover:text-[#F2F2F0]"
                      style={{ fontStretch: "85%" }}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
