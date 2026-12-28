import type { ReactNode } from "react";

/** Where members reach the site's operator, and the operator's imprint. Shown on both legal pages. */
export const CONTACT_EMAIL = "hallo@plunderclips.com";
export const IMPRINT_URL = "https://aboutselphy.com/en/imprint";

/** Layout of /privacy and /terms: title, date and a readable column. */
export function LegalPage({
  title,
  updated,
  intro,
  children,
}: {
  title: string;
  /** ISO date of the last change to the text. */
  updated: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <article className="screen" aria-labelledby="legal-title">
      <div className="wrap">
        <h1 id="legal-title" className="text-h2">
          {title}
        </h1>
        <p className="text-lead text-muted-foreground mt-4 max-w-[60ch]">{intro}</p>
        <p className="text-muted-foreground mt-6 font-mono text-xs tracking-wider uppercase">
          Last updated{" "}
          <time dateTime={updated}>
            {new Date(updated).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
              timeZone: "UTC",
            })}
          </time>
        </p>
        <div className="mt-12 grid max-w-[68ch] gap-12">{children}</div>
      </div>
    </article>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-4 [&_li]:mt-2 [&_ul]:list-disc [&_ul]:pl-5">
      <h2 className="text-h3">{title}</h2>
      {children}
    </section>
  );
}

export function LegalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="text-headline underline underline-offset-4">
      {children}
    </a>
  );
}
