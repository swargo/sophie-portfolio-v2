import { Tag } from "@/components/atoms/Tag";
import { cx } from "@/utils/cx";
import styles from "./TagList.module.css";

export interface TagListProps {
  tags: string[];
  className?: string;
}

export function TagList({ tags, className }: TagListProps) {
  return (
    <ul role="list" className={cx(styles.list, className)}>
      {tags.map((tag) => (
        <li key={tag}>
          <Tag>{tag}</Tag>
        </li>
      ))}
    </ul>
  );
}
