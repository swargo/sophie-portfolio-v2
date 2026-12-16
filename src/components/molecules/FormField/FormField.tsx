import { Input, type InputProps } from "@/components/atoms/Input";
import { TextArea, type TextAreaProps } from "@/components/atoms/TextArea";
import styles from "./FormField.module.css";

interface FieldBase {
  id: string;
  label: string;
}

export type FormFieldProps =
  | (FieldBase & { multiline?: false } & Omit<InputProps, "id">)
  | (FieldBase & { multiline: true } & Omit<TextAreaProps, "id">);

/** A labelled input, or a textarea when `multiline`. */
export function FormField(props: FormFieldProps) {
  const { id, label, multiline, ...control } = props;

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      {multiline ? (
        <TextArea id={id} {...(control as TextAreaProps)} />
      ) : (
        <Input id={id} {...(control as InputProps)} />
      )}
    </div>
  );
}
