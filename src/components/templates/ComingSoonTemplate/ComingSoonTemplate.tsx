import { Arrow } from "@/components/atoms/Arrow";
import { Text } from "@/components/atoms/Text";
import { TextLink } from "@/components/atoms/TextLink";
import styles from "./ComingSoonTemplate.module.css";

export interface ComingSoonTemplateProps {
  tone: "light" | "dark";
  eyebrow: string;
  title: string;
  body: string;
}

/** Temporary placeholder for sections still in progress. */
export function ComingSoonTemplate({
  tone,
  eyebrow,
  title,
  body,
}: ComingSoonTemplateProps) {
  return (
    <main className={styles.main} data-tone={tone}>
      <div className={styles.inner}>
        <TextLink href="/" className={styles.back}>
          <Arrow direction="left" />
          Back to start
        </TextLink>
        <Text variant="caption" as="p">
          {eyebrow}
        </Text>
        <Text variant="title" as="h1">
          {title}
        </Text>
        <Text>{body}</Text>
      </div>
    </main>
  );
}
