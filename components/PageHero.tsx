import Container from "./Container";

export default function PageHero({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle: string;
}) {
  return (
    <section className="pt-20 pb-12 sm:pt-28 sm:pb-16">
      <Container className="text-center">
        <p className="text-sm font-medium text-brand-600">{eyebrow}</p>
        <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
          {title}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted">{subtitle}</p>
      </Container>
    </section>
  );
}
