import Link from "next/link";
import React from "react";

export const Footer = () => {
  return (
    <footer className="bg-[#242321] px-6 pt-16 pb-8 text-white md:px-12">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-12 border-b border-white/15 pb-14 md:grid-cols-2 lg:grid-cols-4">
          {/* brand */}
          <div>
            <Link
              href="/"
              className="inline-flex flex-col leading-none"
              aria-label="JOKS Clothing home"
            >
              <span className="font-serif text-4xl font-bold tracking-[0.12em]">
                JOKS
              </span>
              <span className="mt-2 text-[9px] tracking-[0.48em]">
                CLOTHING
              </span>
            </Link>

            <p className="mt-6 max-w-xs text-sm leading-7 text-neutral-400">
              Distinctive African menswear for the modern gentleman. Rooted in
              culture, defined by elegance.
            </p>
          </div>

          {/* explore */}
          <div>
            <h3 className="mb-6 text-xs uppercase tracking-[0.25em]">
              Explore
            </h3>

            <ul className="space-y-4 text-sm text-neutral-400">
              <li>
                <Link href="/shop" className="transition-colors hover:text-white">
                  Shop All
                </Link>
              </li>
              <li>
                <Link href="/shop" className="transition-colors hover:text-white">
                  Ready-to-Wear
                </Link>
              </li>
              <li>
                <Link
                  href="/#custom-design"
                  className="transition-colors hover:text-white"
                >
                  Custom Design
                </Link>
              </li>
              <li>
                <Link href="/#our-story" className="transition-colors hover:text-white">
                  Our Story
                </Link>
              </li>
            </ul>
          </div>

          {/* collections */}
          <div>
            <h3 className="mb-6 text-xs uppercase tracking-[0.25em]">
              Collections
            </h3>

            <ul className="space-y-4 text-sm text-neutral-400">
              <li>Agbada</li>
              <li>Senator Wear</li>
              <li>Kaftans</li>
              <li>Accessories</li>
            </ul>
          </div>

          {/* contact */}
          <div>
            <h3 className="mb-6 text-xs uppercase tracking-[0.25em]">
              Get in Touch
            </h3>

            <ul className="space-y-4 text-sm text-neutral-400">
              <li>
                <a
                  href="mailto:info@joksclothing.com"
                  className="transition-colors hover:text-white"
                >
                  Email Us
                </a>
              </li>
              <li>
                <Link
                  href="mailto:info@joksclothing.com?subject=JOKS%20Contact%20Enquiry"
                  className="transition-colors hover:text-white"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <a
                  href="https://instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* bottom bar */}
        <div className="flex flex-col gap-4 pt-8 text-[10px] uppercase tracking-[0.15em] text-neutral-500 md:flex-row md:items-center md:justify-between">
          <p>© 2026 JOKS Clothing. All rights reserved.</p>

          <p>Crafted with purpose. Worn with confidence.</p>
        </div>
      </div>
    </footer>
  );
};
