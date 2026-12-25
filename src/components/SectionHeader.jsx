import useReveal from "../hooks/useReveal";

/**
 * Shared editorial section header — large index numeral, label and rule.
 */
export default function SectionHeader({ index, label }) {
  const ref = useReveal();
  return (
    <div ref={ref} className="reveal mb-16 md:mb-24">
      <div className="flex items-center gap-5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#5C6370]">
        <span className="text-[#80D6B0]">{index}</span>
        <span className="text-[#9299A5]">{label}</span>
        <span className="h-px flex-1 bg-[#232730]" />
      </div>
    </div>
  );
}
