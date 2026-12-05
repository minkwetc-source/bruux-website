import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site bruuux.com, édité par LE BRUUX (Akanda, Gabon).",
  openGraph: {
    title: "Mentions légales | BRUUX.",
    description: "Éditeur, hébergeur et propriété intellectuelle du site bruuux.com.",
  },
};

const SECTIONS: LegalSection[] = [
  {
    title: "Éditeur du site",
    body: (
      <>
        <p>
          Le site bruuux.com est édité par <strong className="text-text-primary">LE BRUUX</strong>,
          société à responsabilité limitée (SARL).
        </p>
        <p>RCCM : GA-LBV-01-2026-B12-00573</p>
        <p>Siège : ENTREE 1ER CITE, Rond-point chaud chaud, BP 111, Akanda, Gabon</p>
        <p>Téléphone : +241 65 50 08 07</p>
        <p>
          E-mail :{" "}
          <a href="mailto:contact@bruuux.com" className="text-text-primary hover:text-accent">
            contact@bruuux.com
          </a>
        </p>
        <p>Direction de la publication : la gérance de LE BRUUX.</p>
      </>
    ),
  },
  {
    title: "Hébergement",
    body: (
      <p>
        Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (vercel.com).
      </p>
    ),
  },
  {
    title: "Propriété intellectuelle",
    body: (
      <>
        <p>
          Les textes, photos, vidéos, logos et marques BRUUX présents sur ce site appartiennent à
          LE BRUUX ou à leurs auteurs. Toute reproduction ou diffusion, même partielle, est
          interdite sans accord écrit.
        </p>
        <p>
          Vous apparaissez sur une photo et souhaitez qu’elle soit retirée ? Écrivez à
          contact@bruuux.com : nous la retirons dans les meilleurs délais.
        </p>
      </>
    ),
  },
  {
    title: "Services de LE BRUUX",
    body: (
      <p>
        Coach CAFOP est un service de LE BRUUX. Ses conditions de vente et sa politique de
        confidentialité figurent sur sa boutique en ligne.
      </p>
    ),
  },
  {
    title: "Droit applicable",
    body: (
      <p>
        Ce site et ces mentions sont soumis au droit gabonais. En cas de litige, une solution
        amiable est recherchée en priorité.
      </p>
    ),
  },
];

export default function MentionsLegalesPage() {
  return <LegalPage title="Mentions légales" updated="5 décembre 2026" sections={SECTIONS} />;
}
