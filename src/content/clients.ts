import type { ProjectCardProps } from "@/components/molecules/ProjectCard";
import type { TemplateCardProps } from "@/components/molecules/TemplateCard";
import type { ProcessStep } from "@/components/organisms/ProcessSection";
import greenRiverImage from "./images/green-river-conservancy.png";
import saharartsImage from "./images/sahararts.png";
import trueNorthImage from "./images/true-north.png";

export const clients = {
  meta: {
    title: "Websites for small businesses",
    description:
      "Custom websites built for small businesses. Clean, fast, and accessible.",
  },
  brand: {
    name: "Sophie Wargo",
    role: "Web Developer & Designer",
  },
  hero: {
    tagline: "Clean. Fast. Simple.",
    headline: "Your business deserves a website that works.",
    primaryCta: { label: "Contact me", href: "/clients/contact" },
    secondaryCta: { label: "See my work", href: "#work" },
    checklist: [
      "Design mockup before any code",
      "Custom-built, with no templates or page builders",
      "Works seamlessly on all devices",
      "Hosting included optionally at launch",
    ],
  },
  about: {
    eyebrow: "About",
    heading: "Hi, I'm Sophie.",
    body: "I'm a web developer who builds clean, accessible websites that just work. With 7+ years of experience at companies like Sephora and Gap Inc, I know how to make the web simple and beautiful for everyone. This website is my portfolio, including live examples of websites I can build for you.",
  },
  services: {
    eyebrow: "Services",
    heading: "What you get",
    items: [
      {
        heading: "Custom Websites",
        body: "Every site I build is fully custom. No templates, no page builders. Just clean, fast code tailored to your needs.",
      },
      {
        heading: "Built for Everyone",
        body: "1 in 6 people have a disability. I build every site to be usable by everyone, so you never leave customers behind.",
      },
      {
        heading: "Design First",
        body: "You'll see exactly what your site looks like before I write a single line of code.",
      },
    ],
  },
  work: {
    eyebrow: "Work",
    heading: "Recent Work",
    subheading:
      "Websites that I've finished and launched. View them on their live domain.",
    projects: [
      {
        name: "The Green River Conservancy",
        description:
          "Website for the Green River Conservancy, a nonprofit dedicated to protecting the Green River ecosystem below Flaming Gorge Reservoir through stewardship, scientific research, education, and advocacy.",
        image: greenRiverImage,
        siteUrl: "https://www.greenriverconservancy.org/",
        tags: ["Nonprofit", "Conservation"],
      },
      {
        name: "True North Home Health & Hospice",
        description:
          "Website for True North Home Health and Hospice, a healthcare provider offering home health, palliative care, and hospice services.",
        image: trueNorthImage,
        siteUrl: "https://truenorthhealthcare.org/",
        tags: ["Healthcare", "Home Services"],
      },
      {
        name: "Sahararts Portfolio",
        description:
          "Portfolio website for Sahararts, a visual artist showcasing their work and creative practice.",
        image: saharartsImage,
        siteUrl: "https://www.sahararts.com/",
        tags: ["Artist", "Portfolio"],
      },
    ] satisfies ProjectCardProps[],
  },
  templates: {
    eyebrow: "Starting Points",
    heading: "Website Starting Points",
    subheading:
      "Ready to launch, and fully customizable with your content and branding.",
    items: [
      {
        name: "Ecommerce",
        description:
          "Sell products online with a clean storefront and secure payment processing. Powered with Stripe.",
        demoUrl: "https://site-templates-tau.vercel.app/shop",
        tags: ["Online Store", "Payments", "Inventory Management"],
      },
      {
        name: "Blog",
        description:
          "Share news, stories and expertise with readable posts organized by category and author.",
        demoUrl: "https://site-templates-tau.vercel.app/blog",
        tags: ["Blog"],
      },
      {
        name: "Scheduler",
        description:
          "Let customers book appointments directly from your website.",
        demoUrl: "https://site-templates-tau.vercel.app/scheduler",
        tags: ["Booking", "Scheduling"],
      },
      {
        name: "Admin Panel",
        description:
          "One place to run your site: write, edit and delete blog posts, adjust your booking schedule, and manage inventory.",
        demoUrl: "https://site-templates-tau.vercel.app/admin",
        tags: ["Dashboard", "Content Management"],
      },
    ] satisfies TemplateCardProps[],
  },
  process: {
    eyebrow: "Process",
    heading: "The Process",
    steps: [
      {
        title: "Discovery",
        description:
          "We start with a conversation about your goals, audience, and timeline.",
      },
      {
        title: "Design",
        description:
          "I deliver full design mockups for your review and approval before a single line of code is written.",
      },
      {
        title: "Build",
        description:
          "Once you've approved the designs, I build your site from the ground up.",
      },
      {
        title: "Review",
        description:
          "You get a live staging link to review. We iterate until everything is exactly right.",
      },
      {
        title: "Launch",
        description:
          "I launch your site and set up reliable hosting. Ongoing support available.",
      },
    ] satisfies ProcessStep[],
  },
  cta: {
    eyebrow: "Contact",
    heading: "Ready to get started?",
    body: "Let's build something great together.",
    button: { label: "Get in touch", href: "/clients/contact" },
  },
  contact: {
    heading: "Get in touch",
    intro:
      "Tell me about your project and I'll get back to you within one business day.",
    success: {
      heading: "Message sent!",
      body: "Thanks for reaching out. I'll be in touch soon.",
    },
  },
  footer: {
    crossLink: {
      label: "Hiring full-time? See my UX engineering work",
      href: "/recruiters",
    },
    homeLink: { label: "Back to start", href: "/" },
  },
};
