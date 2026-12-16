import type { CaseStudyCardProps } from "@/components/molecules/CaseStudyCard";
import type { ExperienceItemProps } from "@/components/molecules/ExperienceItem";

export const recruiters = {
  meta: {
    title: "Senior UX / Design Engineer",
    description:
      "Sophie Wargo is a Senior UX / Design Engineer building design systems, component libraries, and AI tooling at Sephora, with previous work at Gap Inc and Paramount Acceptance.",
  },
  brand: {
    name: "Sophie Wargo",
    role: "Senior UX / Design Engineer",
  },
  hero: {
    status: "Work in progress",
    tagline: "For recruiters & hiring managers",
    headline: "Building the design systems behind Sephora's UI.",
    intro:
      "Senior UX / Design Engineer with 7+ years at Sephora, Gap Inc, and Paramount Acceptance. I build component libraries, design tokens, and AI tooling that keep design and code in sync, with accessibility built in from the start.",
    primaryCta: { label: "See selected work", href: "#work" },
    secondaryCta: { label: "Experience", href: "#experience" },
  },
  work: {
    eyebrow: "Work",
    heading: "Selected Work",
    subheading:
      "Design systems, tooling, and product work. Screenshots and full case studies are on the way.",
    studies: [
      {
        title: "Component Library & Storybook",
        company: "Sephora",
        period: "2023 to present",
        summary:
          "Built Sephora's first atomic component library, implementing the design system through tokens and UX standards, and replaced hard-coded values across the codebase. Introduced Storybook and set the documentation standards that closed the gap between design and development.",
        tags: ["Design Systems", "Design Tokens", "Atomic Design", "Storybook"],
        featured: true,
      },
      {
        title: "AI Design-to-Code Tooling",
        company: "Sephora",
        period: "2023 to present",
        summary:
          "Claude Code agents and skills that use Figma MCP to keep tokens and components in sync with code, plus a two-layer accessibility program: pre-commit WCAG checks and CI screen reader simulation. Custom ESLint rules for ADA compliance add a deterministic layer, so AI-generated code is held to the same standard every time.",
        metric: { value: "~60%", label: "drop in WCAG issues" },
        tags: ["AI Agents", "Figma MCP", "Accessibility", "ESLint"],
      },
      {
        title: "Core Shopping Path Redesign",
        company: "Sephora",
        period: "2023 to present",
        summary:
          "Rebuilt the site's highest-traffic, highest-revenue path, from product listing to checkout, with accessibility at the forefront. Tech Lead on product listing and product detail pages, owning frontend architecture.",
        metric: { value: "6–8", label: "web, iOS, and Android engineers led" },
        tags: ["Tech Lead", "Frontend Architecture", "Accessibility"],
      },
      {
        title: "CSS Modules Migration",
        company: "Sephora",
        period: "2023 to present",
        summary:
          "Moved the entire site off two competing legacy styling systems and onto CSS Modules, making styling consistent sitewide.",
        metric: { value: "1,300+", label: "files migrated" },
        tags: ["CSS Architecture", "Migration"],
      },
      {
        title: "Multi-Brand Design System",
        company: "Gap Inc",
        period: "2022 to 2023",
        summary:
          "Maintained and extended a React design system serving Gap, Athleta, Banana Republic, and Old Navy with brand-specific theming, and owned its Storybook. Also co-built a new internal design system from scratch.",
        metric: { value: "4", label: "brands, one system" },
        tags: ["Theming", "React", "Storybook"],
      },
      {
        title: "Company Style Guide",
        company: "Paramount Acceptance",
        period: "2018 to 2022",
        summary:
          "Created the company's first style guide, replacing one-off components and cutting duplicated work. Designed, prototyped, and usability tested UI, then built it as Angular components.",
        tags: ["Style Guide", "UI Design", "Usability Testing", "Angular"],
      },
    ] satisfies CaseStudyCardProps[],
  },
  focus: {
    eyebrow: "Focus",
    heading: "What I bring",
    items: [
      {
        heading: "Design Systems",
        body: "Component libraries, design tokens, and atomic architecture that keep products consistent across brands and platforms.",
      },
      {
        heading: "Accessibility",
        body: "WCAG 2.1/2.2 certified. Accessibility is built into every component and checked automatically before code ships.",
      },
      {
        heading: "AI-Assisted Workflows",
        body: "Claude Code agents and Figma MCP that sync design with code and get new projects to a working prototype faster.",
      },
      {
        heading: "Deterministic Guardrails",
        body: "AI agents aren't deterministic, so the rules around them have to be. Custom ESLint rules I built for ADA compliance check every change the same way, keeping output predictable and consistent whether a person or an agent wrote it.",
      },
      {
        heading: "Design & Code Parity",
        body: "Partnering with UX on specs, motion tokens, and interaction states so what gets designed is what ships.",
      },
    ],
  },
  experience: {
    eyebrow: "Experience",
    heading: "At a glance",
    roles: [
      {
        organization: "Sephora",
        title: "Senior Engineer, UI/UX and Tech Lead",
        period: "2023 to present",
        current: true,
      },
      { organization: "Gap Inc", title: "UX Engineer", period: "2022 to 2023" },
      {
        organization: "Paramount Acceptance",
        title: "UI/UX Engineer",
        period: "2018 to 2022",
      },
    ] satisfies ExperienceItemProps[],
    education: [
      {
        organization: "Neumont University",
        title: "B.S. Web Design and Development",
        period: "2015 to 2018",
      },
    ] satisfies ExperienceItemProps[],
    toolkit: {
      heading: "Toolkit",
      items: [
        "Design Systems",
        "Component Architecture",
        "Atomic Design",
        "Design Tokens",
        "Claude Code",
        "ESLint",
        "Figma MCP",
        "React",
        "TypeScript",
        "Storybook",
        "Figma",
        "CSS Modules",
        "Sass",
        "Tailwind",
        "WCAG 2.1/2.2",
      ],
    },
  },
  status: {
    eyebrow: "Status",
    heading: "More on the way.",
    body: "Full case studies with screenshots are in progress. In the meantime, I'd love to connect.",
    button: {
      label: "Connect on LinkedIn",
      href: "https://www.linkedin.com/in/sophiewargo",
      external: true,
    },
  },
  footer: {
    crossLink: {
      label: "Need a website? See my freelance work",
      href: "/clients",
    },
    homeLink: { label: "Back to start", href: "/" },
  },
};
