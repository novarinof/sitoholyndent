import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight text-ink">
      <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-mint text-white text-sm">
        H
      </span>
      <span className="text-lg">Holyndent</span>
    </Link>
  );
}
