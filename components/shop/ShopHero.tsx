import React from "react";

export const ShopHero = () => {
  return (
    <section className="px-6 pb-14 pt-16 text-center md:px-12 md:pb-20 md:pt-24">
      <p className="mb-5 text-[10px] uppercase tracking-[0.4em] text-neutral-500 md:text-xs">
        The JOKS Collection
      </p>
      <h1 className="font-serif text-5xl leading-tight md:text-7xl">
        Designed to Be
        <br />
        Remembered.
      </h1>{" "}
      <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-neutral-600">
        Discover distinctive African menswear, where timeless cultural influence
        meets contemporary craftsmanship.
      </p>
      <a
        href="#collections"
        className="mt-9 inline-block border-b border-neutral-800 pb-2 text-[10px] uppercase tracking-[0.22em] transition-opacity hover:opacity-50"
      >
        Explore the Collections
      </a>
    </section>
  );
};
