import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light" | "dark";
  className?: string;
};

const styles = {
  primary: "bg-lime text-ink hover:bg-lime-600",
  secondary: "bg-white text-ink ring-1 ring-line hover:ring-ink/30",
  light: "bg-white text-ink hover:bg-white/90",
  dark: "bg-ink text-white hover:bg-ink/85",
};

export default function Button({ href, children, variant = "primary", className = "" }: Props) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-[15px] font-semibold transition ${styles[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
