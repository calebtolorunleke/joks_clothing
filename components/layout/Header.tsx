import Link from "next/link";
import React from "react";
import CartLink from "../CartLink";

type HeaderProps = {
  variant?: "home" | "shop" | "product" | "bag";
};

export const Header = ({ variant = "home" }: HeaderProps) => {
  const isHome = variant === "home";
  const isShop = variant === "shop";
  const isSimple = variant === "product" || variant === "bag";

  const navigation = isHome
    ? [
        { label: "Ready-to-Wear", href: "/#ready-to-wear" },
        { label: "Custom Design", href: "/#custom-design" },
        { label: "Our Story", href: "/#our-story" },
      ]
    : [
        { label: "Home", href: "/" },
        { label: "Collections", href: "/shop#collections" },
        { label: "The Edit", href: "/shop#pieces" },
      ];

  const actionLabel =
    variant === "product"
      ? "Back to Shop"
      : variant === "bag"
        ? "Continue Shopping"
        : isHome
          ? "Shop"
          : "Get in Touch";

  return (
    <header
      className={
        isHome
          ? "absolute inset-x-0 top-0 z-20 text-white"
          : "border-b border-neutral-200 bg-[#f8f7f4] text-[#242321]"
      }
    >
      <nav
        aria-label="Main navigation"
        className={`mx-auto flex max-w-[1600px] items-center justify-between px-6 md:px-12 ${
          isHome ? "py-7" : isSimple ? "py-6" : "py-5"
        }`}
      >
        <Link
          href="/"
          aria-label="JOKS Clothing home"
          className={`flex flex-col items-center leading-none ${
            isHome ? "text-white" : "text-[#242321]"
          }`}
        >
          <span
            className={`font-serif font-bold tracking-[0.12em] ${
              isHome ? "text-4xl" : isSimple ? "text-2xl" : "text-3xl"
            }`}
          >
            JOKS
          </span>

          {!isSimple && (
            <span className="mt-1 text-[9px] font-medium tracking-[0.48em]">
              CLOTHING
            </span>
          )}
        </Link>

        {!isSimple && (
          <div className="hidden items-center gap-10 md:flex">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={
                  isHome
                    ? "text-xs uppercase tracking-[0.16em] transition-opacity hover:opacity-60"
                    : "text-xs uppercase tracking-[0.18em] text-neutral-600 transition-colors hover:text-[#9b7653]"
                }
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}

        <div className="flex items-center gap-6">
          {isShop ? (
            <a
              href="mailto:info@joksclothing.com?subject=JOKS%20Collection%20Enquiry"
              className="border border-neutral-800 px-4 py-3 text-[10px] uppercase tracking-[0.18em] transition-colors hover:bg-neutral-900 hover:text-white md:px-6"
            >
              Get in Touch
            </a>
          ) : (
            <Link
              href="/shop"
              className={
                isHome
                  ? "text-xs uppercase tracking-[0.16em] transition-opacity hover:opacity-60"
                  : "text-[10px] uppercase tracking-[0.2em] transition-colors hover:text-[#9b7653]"
              }
            >
              {actionLabel}
            </Link>
          )}

          {isHome ? <CartLink tone="light" /> : <CartLink />}
        </div>
      </nav>
    </header>
  );
};
