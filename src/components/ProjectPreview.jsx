/**
 * Project showcase previews — real screenshots of the live sites.
 * Each image is an optimised WebP stored locally in /public/assets/projects,
 * so they load instantly, never break, and add zero network requests to a CDN.
 */

const SCREENSHOTS = {
  "Ember & Oak": "/assets/projects/ember-oak.webp",
  "NORTHLINE FITNESS": "/assets/projects/northline-fitness.webp",
  "ATELIER ESTATES": "/assets/projects/atelier-estates.webp",
};

export default function ProjectPreview({ title = "Ember & Oak" }) {
  const src = SCREENSHOTS[title] ?? SCREENSHOTS["Ember & Oak"];

  return (
    <div className="group relative overflow-hidden border border-[#232730] bg-[#15171B]">
      <div className="aspect-[16/10] w-full overflow-hidden">
        <img
          src={src}
          alt={`${title} website screenshot`}
          loading="lazy"
          width={1280}
          height={800}
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        {/* Subtle darkening on hover for depth */}
        <div className="pointer-events-none absolute inset-0 bg-[#090A0C]/0 transition-colors duration-500 group-hover:bg-[#090A0C]/20" />
      </div>
    </div>
  );
}
