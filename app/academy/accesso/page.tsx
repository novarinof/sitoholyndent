import type { Metadata } from "next";
import Container from "@/components/Container";
import LoginForm from "./LoginForm";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Accesso all'Academy",
  robots: { index: false, follow: false },
};

export default async function AccessoPage({ searchParams }: { searchParams: Promise<{ da?: string }> }) {
  const { da } = await searchParams;
  return (
    <section className="py-24 sm:py-32">
      <Container className="text-center">
        <p className="eyebrow justify-center">Holyndent Academy</p>
        <h1 className="mx-auto mt-4 max-w-2xl text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
          I video per usare Holyndent <em className="font-bold">al meglio.</em>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted">
          L&apos;Academy è riservata agli studi che usano Holyndent. Inserisci la password che ti abbiamo dato.
        </p>
        <LoginForm next={da ?? "/academy"} />
        <p className="mt-8 text-sm text-muted">
          Non hai la password? Scrivici a{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-ink underline underline-offset-4">
            {CONTACT_EMAIL}
          </a>
        </p>
      </Container>
    </section>
  );
}
