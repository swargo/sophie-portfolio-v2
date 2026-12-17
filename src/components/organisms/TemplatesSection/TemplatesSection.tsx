import { Reveal } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import {
  TemplateCard,
  type TemplateCardProps,
} from "@/components/molecules/TemplateCard";
import styles from "./TemplatesSection.module.css";

export interface TemplatesSectionProps {
  id: string;
  index: number;
  eyebrow: string;
  heading: string;
  subheading: string;
  items: TemplateCardProps[];
}

export function TemplatesSection({
  id,
  index,
  eyebrow,
  heading,
  subheading,
  items,
}: TemplatesSectionProps) {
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
      <ul role="list" className={styles.list}>
        {items.map((item, i) => (
          <Reveal
            as="li"
            index={i}
            key={item.name}
            className={styles.item}
          >
            <TemplateCard {...item} />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
