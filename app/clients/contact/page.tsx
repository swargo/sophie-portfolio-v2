import type { Metadata } from "next";
import { Section } from "@/components/atoms/Section";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { ContactForm } from "@/components/organisms/ContactForm";
import { clients } from "@/content/clients";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch to start building your website.",
};

export default function ContactPage() {
  const { contact } = clients;

  return (
    <Section id="contact" labelledBy="contact-title">
      <div className={styles.layout}>
        <SectionHeader
          level={1}
          eyebrow="Contact"
          title={contact.heading}
          titleId="contact-title"
          description={contact.intro}
        />
        <ContactForm success={contact.success} returnHref="/clients" />
      </div>
    </Section>
  );
}
