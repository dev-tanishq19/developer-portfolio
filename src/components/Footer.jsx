import { ArrowUp, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { site } from "../data/site";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-[#232730]">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row md:px-10 lg:px-16">
        <p className="font-mono text-xs text-[#5C6370]">
          © {year} <span className="text-[#9299A5]">{site.name}</span> — All rights reserved
        </p>

        <div className="flex items-center gap-5">
          <a
            href={`mailto:${site.email}`}
            aria-label="Email"
            className="text-[#5C6370] transition-colors hover:text-[#80D6B0]"
          >
            <Mail size={16} strokeWidth={1.5} />
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-[#5C6370] transition-colors hover:text-[#80D6B0]"
          >
            <GithubIcon size={16} />
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-[#5C6370] transition-colors hover:text-[#80D6B0]"
          >
            <LinkedinIcon size={16} />
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="ml-2 inline-flex h-9 w-9 items-center justify-center border border-[#232730] text-[#9299A5] transition-colors hover:border-[#80D6B0]/50 hover:text-[#80D6B0]"
          >
            <ArrowUp size={14} strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </footer>
  );
}
