import { ArrowUpRight } from "lucide-react";
import { site } from "../data/site";
import SectionHeader from "./SectionHeader";
import useReveal from "../hooks/useReveal";

const contactLinks = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "GitHub", value: "github.com/dev-tanishq19", href: site.github },
  { label: "LinkedIn", value: "in/tanishq-kalra", href: site.linkedin },
];

export default function Contact() {
  const ref = useReveal();
  return (
    <section id="contact" className="border-t border-[#232730]">
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 md:py-36 lg:px-16">
        <SectionHeader index="05" label="Contact" />

        <div ref={ref} className="reveal">
          <h2 className="display-condensed text-[clamp(2.5rem,9vw,8.5rem)] text-[#F2F2F0]">
            Let&apos;s build
            <br />
            <span className="text-[#80D6B0]">something great.</span>
          </h2>

          <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-12">
            {/* Intro + primary email CTA */}
            <div className="md:col-span-6">
              <p className="max-w-md text-lg leading-relaxed text-[#9299A5]">
                Have a project in mind, or just want to talk about the web?
                I&apos;m always open to interesting work.
              </p>

              <a
                href={`mailto:${site.email}`}
                className="group mt-8 inline-flex items-center gap-3 border border-[#80D6B0] bg-[#80D6B0] px-7 py-4 font-display text-sm font-bold uppercase tracking-wide text-[#090A0C] transition-all hover:bg-transparent hover:text-[#80D6B0]"
                style={{ fontStretch: "80%" }}
              >
                {site.email}
                <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            {/* Channel list */}
            <ul className="divide-y divide-[#232730] border-y border-[#232730] md:col-span-6">
              {contactLinks.map(({ label, value, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
                    className="group flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-6 transition-colors hover:bg-[#15171B]"
                  >
                    <span className="flex min-w-0 flex-wrap items-baseline gap-x-5 gap-y-1">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5C6370]">
                        {label}
                      </span>
                      <span className="font-display text-lg font-bold uppercase tracking-tight text-[#F2F2F0] transition-colors group-hover:text-[#80D6B0] md:text-xl">
                        {value}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="text-[#5C6370] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#80D6B0]"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
