import Image from "next/image";

/** Screenshot del gestionale dentro una finestra con i tre pallini, più leggera del portatile. */
export default function WindowFrame({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-line bg-white shadow-[0_30px_80px_-30px_rgba(78,64,211,0.35)] ${className}`}
    >
      <div className="flex items-center gap-1.5 border-b border-line bg-soft px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
      </div>
      <Image
        src={src}
        alt={alt}
        width={800}
        height={500}
        sizes="(min-width: 1024px) 560px, 92vw"
        className="block h-auto w-full"
      />
    </div>
  );
}
