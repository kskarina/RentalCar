"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import css from "./Header.module.css";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/catalog", label: "Catalog" },
];

const Header = () => {
  const pathname = usePathname();

  // Exact match: on a car page (/catalog/<id>) neither link is highlighted
  const isActive = (href: string) => pathname === href;

  return (
    <header className={css.header}>
      <div className={clsx("container", css.inner)}>
        <Link href="/" className={css.logo}>
          Rental<span className={css.logoAccent}>Car</span>
        </Link>
        <nav aria-label="Main">
          <ul className={css.list}>
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={clsx(css.link, isActive(href) && css.active)}
                  aria-current={isActive(href) ? "page" : undefined}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
