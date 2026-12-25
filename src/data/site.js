/**
 * Central site content.
 * Edit these values to update the portfolio — nothing hardcoded in components.
 */

export const site = {
  name: "Tanishq Kalra",
  role: "Web Developer",
  // Contact details.
  email: "k.tanishq1905@gmail.com",
  github: "https://github.com/dev-tanishq19",
  linkedin: "https://www.linkedin.com/in/tanishq-kalra/",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const skills = [
  {
    title: "Frontend Development",
    description: "Interfaces built with modern, maintainable web standards.",
    items: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    title: "Programming Languages",
    description: "Core languages behind everything I build.",
    items: ["JavaScript", "React", "HTML", "CSS"],
  },
  {
    title: "Development Tools",
    description: "The workflow that keeps projects clean and shipped.",
    items: ["Git", "GitHub", "VS Code"],
  },
];

export const projects = [
  {
    title: "Ember & Oak",
    description:
      "A premium restaurant website — refined typography, elegant imagery and a reservation flow that feels as considered as the menu.",
    technologies: ["React", "Vite", "Tailwind CSS"],
    liveUrl: "https://ember-and-oak-restaurant-lime.vercel.app/",
    // Configurable — leave as empty string until a repo is supplied.
    githubUrl: "",
  },
  {
    title: "NORTHLINE FITNESS",
    description:
      "A premium strength and conditioning studio website featuring an immersive visual design, programme sections, membership plans, trainer profiles, an interactive weekly schedule, and a validated contact form.",
    technologies: ["React", "Vite", "Tailwind CSS", "JavaScript", "Lucide React"],
    liveUrl: "https://northline-fitness.vercel.app/",
    githubUrl: "https://github.com/dev-tanishq19/northline-fitness",
  },
  {
    title: "ATELIER ESTATES",
    description:
      "A premium real estate website featuring an editorial design aesthetic, architectural photography, interactive property discovery, search and filtering, price sorting, featured property showcases and a validated enquiry form.",
    technologies: ["React", "Vite", "JavaScript", "Tailwind CSS", "Lucide React"],
    liveUrl: "https://atelier-estates-sigma.vercel.app/",
    githubUrl: "https://github.com/dev-tanishq19/atelier-estates",
  },
];

export const services = [
  {
    title: "Landing Page Development",
    description:
      "High-converting, focused single pages that make a product or idea impossible to ignore.",
  },
  {
    title: "Business Websites",
    description:
      "Complete company sites that build trust and turn visitors into clients.",
  },
  {
    title: "Website Redesign",
    description:
      "Modernising existing sites — cleaner structure, better performance, sharper identity.",
  },
  {
    title: "Responsive Development",
    description:
      "Pixel-precise layouts that hold up beautifully on every screen, from phone to desktop.",
  },
];
