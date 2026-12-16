import { Reveal } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import {
  ProjectCard,
  type ProjectCardProps,
} from "@/components/molecules/ProjectCard";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import styles from "./WorkSection.module.css";

export interface WorkSectionProps {
  id: string;
  index: number;
  eyebrow: string;
  heading: string;
  subheading: string;
  projects: ProjectCardProps[];
}

export function WorkSection({
  id,
  index,
  eyebrow,
  heading,
  subheading,
  projects,
}: WorkSectionProps) {
  const titleId = `${id}-title`;
  return (
    <Section id={id} labelledBy={titleId}>
      <SectionHeader
        index={index}
        eyebrow={eyebrow}
        title={heading}
        titleId={titleId}
        description={subheading}
      />
      <ul role="list" className={styles.grid}>
        {projects.map((project, i) => (
          <Reveal as="li" index={i} key={project.siteUrl}>
            <ProjectCard {...project} />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
