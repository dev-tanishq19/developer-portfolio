import SectionHeader from "./SectionHeader";
import useReveal from "../hooks/useReveal";

export default function About() {
  const ref = useReveal();
  return (
    <section id="about" className="relative border-t border-[#232730]">
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 md:py-36 lg:px-16">
        <SectionHeader index="01" label="About" />

        <div ref={ref} className="reveal">
          {/* Expressive editorial heading */}
          <h2
            className="display-condensed text-[clamp(2.25rem,7vw,6.5rem)] text-[#F2F2F0]"
          >
            Building modern
            <br />
            <span className="text-[#9299A5]">digital</span>{" "}
            <span className="text-[#80D6B0]">experiences</span>
          </h2>

          {/* Editorial architectural photograph — cinematic band */}
          <div className="relative mt-12 overflow-hidden border border-[#232730] md:mt-16">
            <img
              src="/assets/images/about-detail.webp"
              alt="Black and white architectural photography of a modern city street"
              loading="lazy"
              width={1000}
              height={667}
              className="aspect-[16/9] w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03] md:aspect-[21/9]"
            />
            {/* Dark gradient to blend into the page */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090A0C]/80 via-transparent to-[#090A0C]/40" />
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-12 md:mt-16">
            {/* Left: short intro */}
            <div className="md:col-span-5">
              <p className="text-lg leading-relaxed text-[#9299A5]">
                I&apos;m <span className="text-[#F2F2F0]">Tanishq Kalra</span>, a web
                developer focused on building useful digital experiences — things
                that work well, look considered and are genuinely pleasant to use.
              </p>
            </div>

            {/* Right: supporting paragraphs */}
            <div className="md:col-span-6 md:col-start-7">
              <p className="leading-relaxed text-[#9299A5]">
                My approach is shaped by a commitment to{" "}
                <span className="text-[#F2F2F0]">learning</span> — constantly refining
                how I build — a strong sense of{" "}
                <span className="text-[#F2F2F0]">creativity</span> in how I approach
                design and structure, and genuine{" "}
                <span className="text-[#F2F2F0]">problem solving</span> when turning a
                brief into something that works.
              </p>
              <p className="mt-5 leading-relaxed text-[#9299A5]">
                I care about the quality of the final result: clean, maintainable code,
                fast pages and a design that feels premium without being loud.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
