import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" aria-label="Holyndent, vai alla home" className="flex items-center gap-2.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/mark.svg" alt="" width={28} height={32} className="h-8 w-auto" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/wordmark.svg" alt="Holyndent" width={110} height={22} className="h-[19px] w-auto" />
    </Link>
  );
}
