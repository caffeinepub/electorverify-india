import type { ReactNode } from "react";

interface CardWithTricolorProps {
  children: ReactNode;
  className?: string;
}

export function CardWithTricolor({
  children,
  className = "",
}: CardWithTricolorProps) {
  return (
    <div
      className={`bg-card rounded-lg shadow-card overflow-hidden ${className}`}
    >
      <div className="card-tricolor-top" />
      <div className="p-6">{children}</div>
    </div>
  );
}
