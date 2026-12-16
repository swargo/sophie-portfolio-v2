"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { Button } from "@/components/atoms/Button";
import { Text } from "@/components/atoms/Text";
import { TextLink } from "@/components/atoms/TextLink";
import { VisuallyHidden } from "@/components/atoms/VisuallyHidden";
import { FormField } from "@/components/molecules/FormField";
import styles from "./ContactForm.module.css";

export interface ContactFormProps {
  success: { heading: string; body: string };
  /** Where the success state's link returns to. */
  returnHref: string;
}

type Status = "idle" | "sending" | "success" | "error";

const EMPTY = { name: "", email: "", message: "", honeypot: "" };

/**
 * Posts to /api/contact. Spam protection is invisible to people: a hidden
 * honeypot field and a minimum time on page before submitting.
 */
export function ContactForm({ success, returnHref }: ContactFormProps) {
  const [values, setValues] = useState(EMPTY);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const loadedAt = useRef(0);
  const successHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    loadedAt.current = Date.now();
  }, []);

  // The form is replaced on success; move focus to the confirmation so
  // keyboard and screen reader users land on it.
  useEffect(() => {
    if (status === "success") successHeading.current?.focus();
  }, [status]);

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, loadedAt: loadedAt.current }),
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.error ?? "Something went wrong. Please try again.",
        );
      }
      setStatus("success");
    } catch (caught) {
      setStatus("error");
      setError(
        caught instanceof Error
          ? caught.message
          : "Something went wrong. Please try again.",
      );
    }
  }

  if (status === "success") {
    return (
      <div className={styles.success}>
        <h2
          ref={successHeading}
          tabIndex={-1}
          className={styles.successHeading}
        >
          {success.heading}
        </h2>
        <Text>{success.body}</Text>
        <TextLink href={returnHref}>Back to home</TextLink>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit}
      aria-busy={sending}
      aria-describedby="contact-required"
    >
      <p id="contact-required" className={styles.note}>
        All fields are required.
      </p>
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          type="text"
          name="honeypot"
          value={values.honeypot}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <FormField
        id="contact-name"
        name="name"
        label="Name"
        type="text"
        autoComplete="name"
        required
        maxLength={100}
        value={values.name}
        onChange={handleChange}
      />
      <FormField
        id="contact-email"
        name="email"
        label="Email"
        type="email"
        autoComplete="email"
        required
        value={values.email}
        onChange={handleChange}
      />
      <FormField
        id="contact-message"
        name="message"
        label="Message"
        multiline
        required
        maxLength={5000}
        value={values.message}
        onChange={handleChange}
      />

      {status === "error" && (
        <p role="alert" className={styles.error}>
          {error}
        </p>
      )}
      <VisuallyHidden>
        <span aria-live="polite">{sending ? "Sending your message…" : ""}</span>
      </VisuallyHidden>

      <Button
        type="submit"
        disabled={sending}
        icon={sending ? undefined : "arrow-right"}
      >
        {sending ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
