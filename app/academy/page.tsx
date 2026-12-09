import type { Metadata } from "next";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import AcademyBrowser from "@/components/academy/AcademyBrowser";
import { videos } from "@/lib/academy";

export const metadata: Metadata = {
  title: "Academy: i video per usare Holyndent",
  description: "Brevi video che mostrano, passo per passo, come usare le funzioni principali di Holyndent.",
  robots: { index: false, follow: false },
};

export default function AcademyPage() {
  return (
    <>
      <PageHero
        eyebrow="Holyndent Academy"
        title="Impara Holyndent in pochi minuti."
        subtitle={`${videos.length} video brevi, uno per ogni funzione principale. Cerca quello che ti serve o parti dai primi quattro.`}
      />
      <Container className="pb-24 sm:pb-32">
        <AcademyBrowser />
      </Container>
    </>
  );
}
