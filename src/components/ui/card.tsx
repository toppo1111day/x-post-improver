import type { HTMLAttributes, ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className }: CardProps) {
  return (
    <article
      className={["rounded-lg border border-gray-200 bg-white", className]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </article>
  );
}

export function CardContent({ children, className }: CardProps) {
  return <div className={["space-y-2 p-5", className].filter(Boolean).join(" ")}>{children}</div>;
}

export function CardTitle({ children, className }: CardProps) {
  return (
    <h2 className={["text-lg font-semibold", className].filter(Boolean).join(" ")}>{children}</h2>
  );
}

type CardDescriptionProps = HTMLAttributes<HTMLParagraphElement>;

export function CardDescription({ children, className, ...props }: CardDescriptionProps) {
  return (
    <p className={["text-sm text-gray-600", className].filter(Boolean).join(" ")} {...props}>
      {children}
    </p>
  );
}
