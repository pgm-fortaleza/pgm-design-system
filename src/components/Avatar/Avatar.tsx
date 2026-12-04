import { forwardRef, useState, type HTMLAttributes, type ReactNode } from "react";
import style from "./Avatar.module.css";

export type AvatarSize = "extra-small" | "small" | "medium" | "large";

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  name?: string;
  src?: string;
  icon?: ReactNode;
  size?: AvatarSize;
  decorative?: boolean;
}

const sizes: Record<AvatarSize, string> = {
  "extra-small": style.extraSmall,
  small: style.small,
  medium: style.medium,
  large: style.large,
};

const CONNECTORS = new Set(["da", "das", "de", "di", "do", "dos", "e"]);

export function initials(name: string) {
  const words = name
    .trim()
    .split(/\s+/)
    .filter((word) => word && !CONNECTORS.has(word.toLowerCase()));
  if (words.length === 0) return "";
  const first = Array.from(words[0])[0] ?? "";
  const last = words.length > 1 ? Array.from(words[words.length - 1])[0] ?? "" : "";
  return (first + last).toLocaleUpperCase("pt-BR");
}

const personIcon = (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" focusable="false">
    <path d="M12 12q-1.65 0-2.83-1.18Q8 9.65 8 8t1.17-2.82Q10.35 4 12 4t2.83 1.18Q16 6.35 16 8t-1.17 2.82Q13.65 12 12 12Zm-8 8v-2.8q0-.85.44-1.56.43-.71 1.16-1.09 1.55-.78 3.15-1.16Q10.35 13 12 13t3.25.39q1.6.38 3.15 1.16.73.38 1.16 1.09.44.71.44 1.56V20H4Z" />
  </svg>
);

export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(props, ref) {
  const { name, src, icon, size = "medium", decorative = false, className, ...rest } = props;
  const [failed, setFailed] = useState<string | null>(null);
  const showImage = src && failed !== src;
  const letters = name ? initials(name) : "";

  return (
    <span
      {...rest}
      ref={ref}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : name}
      aria-hidden={decorative || undefined}
      className={[style.avatar, sizes[size], className].filter(Boolean).join(" ")}
    >
      {showImage ? (
        <img className={style.image} src={src} alt="" onError={() => setFailed(src)} />
      ) : letters ? (
        <span aria-hidden="true">{letters}</span>
      ) : (
        <span aria-hidden="true" className={style.icon}>
          {icon ?? personIcon}
        </span>
      )}
    </span>
  );
});
