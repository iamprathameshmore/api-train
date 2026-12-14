import type { PropsWithChildren, ReactNode } from "react";

interface AuthPageShellProps extends PropsWithChildren {
  title: string;
  description?: string;
  footer?: ReactNode;
}

export function AuthPageShell({
  title,
  description,
  footer,
  children,
}: AuthPageShellProps) {
  return (
    <section className="mx-auto w-full max-w-md space-y-5">
      <header className="space-y-1 text-center">
        <h1 className="text-2xl font-semibold">{title}</h1>
        {description ? (
          <p className="text-sm text-muted-foreground">{description}</p>
        ) : null}
      </header>
      {children}
      {footer ? <footer>{footer}</footer> : null}
    </section>
  );
}
