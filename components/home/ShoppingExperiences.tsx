import Image from "next/image";
import React from "react";

const ShoppingExperiences = () => {
  return (
    <section className="grid gap-8 px-6 py-20 md:grid-cols-2 md:px-12 md:py-28">
      <div
        id="ready-to-wear"
        className="group relative min-h-[520px] overflow-hidden bg-neutral-300"
      >
        <Image
          src="/ready-to-wear.jpeg"
          alt="JOKS Ready-to-Wear fashion collection"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/40" />

        <div className="absolute inset-x-0 bottom-0 p-8 text-white md:p-12">
          <p className="mb-3 text-xs uppercase tracking-[0.3em]">
            The Collection
          </p>
          <h2 className="font-serif text-4xl md:text-5xl">Ready-to-Wear</h2>
          <a
            href="#shop"
            className="mt-6 inline-block border-b border-white pb-2 text-xs uppercase tracking-[0.2em]"
          >
            Explore Collection
          </a>
        </div>
      </div>

      <div
        id="custom-design"
        className="group relative min-h-[520px] overflow-hidden bg-neutral-300"
      >
        <Image
          src="/custom-design.jpeg"
          alt="JOKS bespoke custom fashion design"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/40" />

        <div className="absolute inset-x-0 bottom-0 p-8 text-white md:p-12">
          <p className="mb-3 text-xs uppercase tracking-[0.3em]">
            Made for You
          </p>
          <h2 className="font-serif text-4xl md:text-5xl">Custom Design</h2>
          <a
            href="#shop"
            className="mt-6 inline-block border-b border-white pb-2 text-xs uppercase tracking-[0.2em]"
          >
            Discover Bespoke
          </a>
        </div>
      </div>
    </section>
  );
};

export default ShoppingExperiences;
