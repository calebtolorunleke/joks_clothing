import Link from "next/link";
import React from "react";
import CartLink from "../CartLink";

export const Header = () => {
  const navigation = [
    { label: "Ready-to-Wear", href: "/#ready-to-wear" },
    { label: "Custom Design", href: "/#custom-design" },
    { label: "Our Story", href: "/#our-story" },
  ];
  return (
    <header className="absolute inset-x-0 top-0 z-20 text-white">
      {" "}
      <nav className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-7 md:px-12">
        <Link
          href="/"
          className="flex flex-col items-center leading-none text-white"
          aria-label="Joks Clothing home"
        >
          <span className="font-serif text-4xl font-bold tracking-[0.12em]">
            JOKS
          </span>
          <span className="mt-1 text-[9px] font-medium tracking-[0.48em]">
            CLOTHING
          </span>
        </Link>
        <div className="hidden md:flex items-center gap-10">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-xs uppercase tracking-[0.16em] transition-opacity hover:opacity-60"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <Link
            href="/shop"
            className="text-xs uppercase tracking-[0.16em] transition-opacity hover:opacity-60"
          >
            Shop
          </Link>

          <CartLink tone="light" />
        </div>
      </nav>
    </header>
  );
};
