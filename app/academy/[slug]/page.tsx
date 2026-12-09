import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import Player from "@/components/academy/Player";
import { formatDuration, getVideo, startVideos, videoDuration, videos } from "@/lib/academy";

export function generateStaticParams() {
  return videos.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const v = getVideo((await params).slug);
  return {
    title: v ? `${v.title} · Academy` : "Academy",
    description: v?.summary,
    robots: { index: false, follow: false },
  };
}

export default async function VideoPage({ params }: { params: Promise<{ slug: string }> }) {
  const v = getVideo((await params).slug);
  if (!v) notFound();

  const list = v.start ? startVideos : videos.filter((x) => x.category === v.category);
  const idx = list.findIndex((x) => x.slug === v.slug);
  const next = v.start ? list[idx + 1] : (list[idx + 1] ?? videos.find((x) => !x.start && x.category !== v.category && videos.indexOf(x) > videos.indexOf(v)));

  return (
    <section className="py-10 sm:py-14">
      <Container>
        <Link href="/academy" className="text-sm font-medium text-muted hover:text-ink">
          ← Tutti i video
        </Link>
        <div className="mt-6 flex flex-wrap items-center gap-2 text-sm text-muted">
          {v.start && <span className="rounded-full bg-lime px-2.5 py-0.5 font-semibold text-ink">Per iniziare · passo {v.start} di 4</span>}
          <span>{v.category}</span>
          <span aria-hidden>·</span>
          <span>{formatDuration(videoDuration(v))}</span>
        </div>
        <h1 className="mt-3 text-3xl font-bold tracking-[-0.03em] sm:text-5xl">{v.title}</h1>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">{v.summary}</p>

        <div className="mt-10">
          <Player video={v} />
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
          <p className="text-sm text-muted">Le schermate del video usano dati di esempio.</p>
          {next && (
            <Link href={`/academy/${next.slug}`} className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[15px] font-semibold text-white hover:bg-ink/85">
              Prossimo: {next.title} →
            </Link>
          )}
        </div>
      </Container>
    </section>
  );
}
