import Link from "next/link";
import { navigation } from "../config/navigation";
import { TemporaryLogo } from "./Logo/TemporaryLogo";

export function Header1() {
  return (
    <header className="w-full flex justify-between">
      <TemporaryLogo />

      <nav>
        <ul className="flex gap-4">
          {navigation.map((item) => (
            <li key={item.href}>
              {item.external ? (
                <a href={item.href}>{item.label}</a>
              ) : (
                <Link href={item.href}>{item.label}</Link>
              )}
            </li>
          ))}
        </ul>
      </nav>
      <a href="">Let's Talk</a>
    </header>
  );
}
