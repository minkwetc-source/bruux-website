import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Comment LE BRUUX traite les données personnelles collectées via bruuux.com.",
  openGraph: {
    title: "Politique de confidentialité | BRUUX.",
    description: "Données collectées, usages, durées de conservation et vos droits.",
  },
};

const SECTIONS: LegalSection[] = [
  {
    title: "Qui est responsable ?",
    body: (
      <p>
        LE BRUUX, SARL, ENTREE 1ER CITE, Rond-point chaud chaud, BP 111, Akanda, Gabon,
        joignable à contact@bruuux.com.
      </p>
    ),
  },
  {
    title: "Quelles données ?",
    body: (
      <ul className="flex list-disc flex-col gap-2 pl-5">
        <li>
          ce que vous nous envoyez via un formulaire du site, sur WhatsApp ou par e-mail : nom,
          e-mail, numéro de téléphone, compte Instagram, message ;
        </li>
        <li>
          pour une réservation ou un billet d’événement : nom, numéro de téléphone, type de
          billet ;
        </li>
        <li>
          des statistiques de visite anonymes et agrégées (pages vues, type d’appareil), mesurées
          sans cookie publicitaire.
        </li>
      </ul>
    ),
  },
  {
    title: "Pourquoi ?",
    body: (
      <p>
        Pour vous répondre, gérer vos réservations et billets, étudier votre candidature à la
        #BRUXFAMILLY, vous informer de nos événements si vous l’avez demandé, et améliorer le
        site.
      </p>
    ),
  },
  {
    title: "Qui y a accès ?",
    body: (
      <p>
        LE BRUUX et ses prestataires techniques, uniquement pour faire fonctionner le site :
        Vercel (hébergement et statistiques), Supabase (base de données), Cloudinary (images) et
        Meta (WhatsApp). Vos données ne sont jamais vendues ni louées.
      </p>
    ),
  },
  {
    title: "Combien de temps ?",
    body: (
      <p>
        Jusqu’à 3 ans après notre dernier échange. Les données liées à un achat sont conservées le
        temps exigé par la loi comptable.
      </p>
    ),
  },
  {
    title: "Vos droits",
    body: (
      <>
        <p>
          Conformément à la loi gabonaise n° 001/2011 relative à la protection des données à
          caractère personnel, vous pouvez demander l’accès à vos données, leur correction ou
          leur suppression, et vous opposer à leur utilisation, en écrivant à
          contact@bruuux.com.
        </p>
        <p>
          Si vous avez moins de 18 ans, utilisez nos services avec l’accord de vos parents ou de
          votre tuteur.
        </p>
      </>
    ),
  },
];

export default function ConfidentialitePage() {
  return (
    <LegalPage title="Politique de confidentialité" updated="5 décembre 2026" sections={SECTIONS} />
  );
}
