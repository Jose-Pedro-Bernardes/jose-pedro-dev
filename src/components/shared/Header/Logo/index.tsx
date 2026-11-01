import Link from "next/link";
import Image from "next/image";

export function Logo() {
  return (
    <Link href="/" aria-label="Página inicial">
      <Image
        src="/header/logoLight.png"
        alt=""
        width={240}
        height={180}
        className="block dark:hidden"
        priority
      />

      <Image
        src="/header/logoDark.png"
        alt=""
        width={240}
        height={180}
        className="hidden dark:block"
        priority
      />
    </Link>
  );
}
