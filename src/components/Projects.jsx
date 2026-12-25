import { ExternalLink, ArrowUpRight } from "lucide-react";
import ProjectPreview from "./ProjectPreview";
import { GithubIcon } from "./BrandIcons";
import { projects } from "../data/site";
import SectionHeader from "./SectionHeader";
import useReveal from "../hooks/useReveal";

export default function Projects() {
  const ref = useReveal();
  return (
    <section id="projects" className="border-t border-[#232730]">
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 md:py-36 lg:px-16">
        <SectionHeader index="03" label="Selected Work" />

        <div ref={ref} className="reveal">
          {/* Editorial heading */}
          <h2 className="display-condensed mb-16 text-[clamp(2rem,6vw,5.5rem)] text-[#F2F2F0] md:mb-24">
            Featured
            <br />
            <span className="text-[#80D6B0]">projects.</span>
          </h2>

          <div className="space-y-24 md:space-y-40">
            {projects.map((project, i) => {
              const reversed = i % 2 === 1;
              return (
                <article key={project.title} className="group">
                  {/* Project index + name */}
                  <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-[#232730] pb-6">
                    <h3
                      className="display-condensed text-[clamp(1.75rem,5vw,4rem)] text-[#F2F2F0] transition-colors group-hover:text-[#80D6B0]"
                    >
                      {project.title}
                    </h3>
                    <span className="font-mono text-xs text-[#5C6370]">
                      {String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Asymmetric body */}
                  <div className={`grid gap-8 md:grid-cols-12 md:gap-12 ${reversed ? "" : ""}`}>
                    {/* Preview */}
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.title} live site in a new tab`}
                      className={`block md:col-span-7 ${reversed ? "md:order-2" : ""}`}
                    >
                      <ProjectPreview title={project.title} />
                    </a>

                    {/* Details */}
                    <div
                      className={`flex flex-col justify-center md:col-span-5 ${reversed ? "md:order-1" : ""}`}
                    >
                      <p className="leading-relaxed text-[#9299A5]">
                        {project.description}
                      </p>

                      <ul className="mt-6 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <li
                            key={tech}
                            className="border border-[#232730] bg-[#15171B] px-3 py-1 font-mono text-[11px] text-[#9299A5]"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-8 flex flex-wrap items-center gap-6">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="group/link inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wide text-[#F2F2F0] transition-colors hover:text-[#80D6B0]"
                          style={{ fontStretch: "85%" }}
                        >
                          <ExternalLink size={14} className="text-[#80D6B0]" />
                          Live Demo
                          <ArrowUpRight size={14} className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                        </a>

                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 font-mono text-xs text-[#9299A5] transition-colors hover:text-[#F2F2F0]"
                          >
                            <GithubIcon size={14} />
                            GitHub
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-2 font-mono text-xs text-[#5C6370]">
                            <GithubIcon size={14} />
                            GitHub — soon
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
