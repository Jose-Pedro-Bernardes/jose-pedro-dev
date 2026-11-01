import Link from "next/link";

export function TemporaryLogo() {
  return (
    <Link href="/">
      <p
        className="
         text-[var(--text-primary)]
         font-display
         font-bold
         text-xl

         hero:text-2xl
        "
      >
        JPD<span className="text-[var(--accent-soft)]">.</span>
      </p>
    </Link>
  );
}
