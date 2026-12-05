import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";

export interface LegalSection {
  title: string;
  body: ReactNode;
}

interface LegalPageProps {
  title: string;
  updated: string;
  sections: LegalSection[];
}

// Shared layout for the static legal pages (server component).
export function LegalPage({ title, updated, sections }: LegalPageProps) {
  return (
    <main>
      <section className="bg-bg-primary pb-20 pt-32 md:pb-28 md:pt-40">
        <div className="container-bruux max-w-3xl">
          <p className="label-muted">LE BRUUX</p>
          <h1 className="mt-4 font-heading text-5xl leading-none tracking-[0.04em] text-white md:text-7xl">
            {title}
          </h1>
          <p className="mt-6 font-body text-sm text-text-tertiary">
            Dernière mise à jour : {updated}
          </p>
          <div className="mt-12 flex flex-col gap-10">
            {sections.map((s) => (
              <div key={s.title}>
                <h2 className="font-heading text-2xl tracking-[0.04em] text-white md:text-3xl">
                  {s.title}
                </h2>
                <div className="mt-4 flex flex-col gap-3 font-body text-base leading-relaxed text-text-secondary">
                  {s.body}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
