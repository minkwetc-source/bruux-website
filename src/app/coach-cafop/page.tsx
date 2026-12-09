import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";

const SHOP_URL = "https://klhujnnq.mychariow.com";
// Coach number in the 8-digit form WhatsApp knows (tested: shows "Coach CAFOP").
const COACH_WHATSAPP_URL = "https://wa.me/24107735736?text=Bonjour";

export const metadata: Metadata = {
  title: "Coach CAFOP, un service de LE BRUUX",
  description:
    "Coach CAFOP aide les candidats au concours CAFOP (Côte d'Ivoire) à réviser chaque jour sur WhatsApp. Un service de LE BRUUX.",
  openGraph: {
    title: "Coach CAFOP, un service de LE BRUUX",
    description:
      "Quiz quotidien sur WhatsApp, corrections expliquées et concours blanc chaque samedi.",
  },
};

const STEPS = [
  "Chaque jour, un petit quiz sur WhatsApp : français, culture générale, mathématiques et logique.",
  "Une correction expliquée après chaque réponse.",
  "Tes erreurs reviennent jusqu'à ce que tu les maîtrises.",
  "Chaque samedi, un concours blanc et un classement entre abonnés.",
];

const LEGAL_LINKS = [
  { href: `${SHOP_URL}/legal-notice`, label: "Mentions légales" },
  { href: `${SHOP_URL}/privacy-policy`, label: "Confidentialité" },
  { href: `${SHOP_URL}/terms-of-service`, label: "Conditions de vente" },
];

export default function CoachCafopPage() {
  return (
    <main>
      <section className="relative w-full overflow-hidden bg-bg-primary pb-16 pt-32 md:pb-24 md:pt-40">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(196,163,90,0.14),transparent_55%)]"
        />
        <div className="container-bruux relative z-10 max-w-3xl">
          <p className="label-muted">Un service de LE BRUUX</p>
          <h1 className="mt-4 font-heading text-6xl leading-none tracking-[0.04em] text-white md:text-8xl">
            Coach CAFOP
          </h1>
          <p className="mt-8 font-body text-lg text-text-secondary">
            Coach CAFOP aide les candidats au concours d&apos;entrée au CAFOP
            (Côte d&apos;Ivoire) à réviser chaque jour sur WhatsApp.
          </p>
        </div>
      </section>

      <section className="bg-bg-primary pb-20 md:pb-28">
        <div className="container-bruux max-w-3xl">
          <h2 className="font-heading text-3xl tracking-[0.04em] text-white md:text-4xl">
            Comment ça marche
          </h2>
          <ul className="mt-8 flex flex-col gap-4">
            {STEPS.map((step) => (
              <li
                key={step}
                className="border-l-2 border-accent pl-4 font-body text-base text-text-primary"
              >
                {step}
              </li>
            ))}
          </ul>

          <p className="mt-10 font-body text-base text-text-primary">
            <strong>Essai gratuit de 3 jours</strong> : écris « Bonjour » au
            coach sur WhatsApp, au +241 07 73 57 36. Ensuite, un Pass au choix.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={COACH_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-accent px-6 py-4 font-body text-xs font-semibold uppercase tracking-button text-bg-primary transition-colors duration-200 hover:bg-accent-hover"
            >
              Essayer 3 jours gratuits
            </a>
            <a
              href={SHOP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center border border-accent px-6 py-4 font-body text-xs font-semibold uppercase tracking-button text-accent transition-colors duration-200 hover:bg-accent hover:text-bg-primary"
            >
              Voir les Pass
            </a>
          </div>

          <p className="mt-12 font-body text-sm text-text-secondary">
            Coach CAFOP est un service indépendant de préparation. Il n&apos;a
            aucun lien avec la DECO, le ministère de l&apos;Éducation nationale
            ou les CAFOP.
          </p>

          <div className="mt-10 border-t border-border-subtle pt-8">
            <p className="font-body text-sm text-text-secondary">
              <strong className="text-text-primary">Éditeur</strong> : LE
              BRUUX, SARL — ENTREE 1ER CITE, Rond-point chaud chaud, BP 111,
              Akanda, Gabon — +241 65 50 08 07 —{" "}
              <a href="mailto:contact@bruuux.com" className="hover:text-accent">
                contact@bruuux.com
              </a>
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              {LEGAL_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-sm text-text-primary underline-offset-4 hover:text-accent hover:underline"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
