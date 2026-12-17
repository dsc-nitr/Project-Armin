import type { ReactNode } from "react";

interface TypographyProps {
  children: ReactNode;
  className?: string;
}

export function Heading({ children, className = "" }: TypographyProps) {
  return (
    <h1 className={`text-3xl font-bold tracking-tight ${className}`}>
      {children}
    </h1>
  );
}

export function Text({ children, className = "" }: TypographyProps) {
  return (
    <p className={`text-base leading-relaxed text-neutral-600 ${className}`}>
      {children}
    </p>
  );
}
