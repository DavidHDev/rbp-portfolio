import type { CSSProperties, ReactNode } from "react";

type Props = {
  size?: number;
  className?: string;
  style?: CSSProperties;
};

export function DottedPattern({
  size = 10,
  className,
  style,
}: Props): ReactNode {
  return (
    <div
      aria-hidden="true"
      className={`${`text-foreground/15 shadow-xl/5 ${className ?? ""}`} [background-image:radial-gradient(circle,_currentColor_1px,_transparent_1px)]`}
      style={{ backgroundSize: `${size}px ${size}px`, ...style }}
    />
  );
}
