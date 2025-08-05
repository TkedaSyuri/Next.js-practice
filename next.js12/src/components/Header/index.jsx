//import Image from "next/image";
import HeaderStyles from "src/components/Header/Header.module.css";
import Link from "next/link";

const NAV_ITEMS = [
  { href: "/", label: "index" },
  { href: "/about", label: "about" },
];

export const Header = () => {
  return (
    <div>
      <header className={HeaderStyles.header}>
        {NAV_ITEMS.map((item) => {
          return (
            <Link key={item.href} href={item.href}>
              <div className={HeaderStyles.ancher}>{item.label}</div>
            </Link>
          );
        })}
      </header>
    </div>
  );
};
