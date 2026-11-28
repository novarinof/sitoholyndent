import Image from "next/image";

/** Screenshot del gestionale dentro una cornice da portatile. */
export default function LaptopFrame({
  src,
  alt,
  priority = false,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <div className="mx-auto w-full">
      {/* Schermo */}
      <div className="relative mx-auto w-[88%] rounded-t-[18px] border border-[#2a2b30] bg-[#0d0e12] p-[1.6%] pb-[2.2%] shadow-[0_50px_120px_-40px_rgba(78,64,211,0.45)]">
        <div className="absolute left-1/2 top-[0.6%] h-[0.9%] min-h-1 w-[0.9%] min-w-1 -translate-x-1/2 rounded-full bg-[#2a2b30]" />
        <div className="overflow-hidden rounded-[4px] bg-white">
          <Image
            src={src}
            alt={alt}
            width={800}
            height={500}
            priority={priority}
            sizes="(min-width: 1152px) 960px, 88vw"
            className="block h-auto w-full"
          />
        </div>
      </div>
      {/* Base */}
      <div className="relative mx-auto h-[10px] w-full rounded-b-[14px] bg-gradient-to-b from-[#d9dbe0] to-[#a9acb4] sm:h-[16px]">
        <div className="absolute left-1/2 top-0 h-[40%] w-[14%] -translate-x-1/2 rounded-b-lg bg-[#c4c6cc]" />
      </div>
    </div>
  );
}
