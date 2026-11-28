import Container from "./Container";
import HeroIntro from "./motion/HeroIntro";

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
        <HeroIntro>
          <p data-hero-fade className="text-sm font-medium text-brand-600">
            {eyebrow}
          </p>
          <h1
            data-hero-fade
            className="mx-auto mt-4 max-w-3xl text-4xl font-bold tracking-[-0.03em] sm:text-6xl"
          >
            {title}
          </h1>
          <p data-hero-fade className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            {subtitle}
          </p>
        </HeroIntro>
      </Container>
    </section>
  );
}
