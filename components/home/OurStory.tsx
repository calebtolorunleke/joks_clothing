import Image from "next/image";
import Link from "next/link";
import React from "react";

export const OurStory = () => {
  return (
    <section
      id="our-story"
      className="grid items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-12 md:py-28"
    >
      <div className="relative min-h-[480px] overflow-hidden bg-neutral-200 md:min-h-[620px]">
        <Image
          src="/joks-our-story.jpeg"
          alt="JOKS Clothing African menswear craftsmanship"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </div>

      <div className="mx-auto max-w-xl">
        <p className="mb-5 text-xs uppercase tracking-[0.35em] text-neutral-500">
          The JOKS Story
        </p>

        <h2 className="font-serif text-4xl leading-tight md:text-5xl lg:text-6xl">
          Rooted in Culture.
          <br />
          Defined by Elegance.
        </h2>

        <p className="mt-7 text-sm leading-8 text-neutral-600">
          JOKS Clothing celebrates the modern gentleman through thoughtfully
          crafted African menswear. Blending cultural heritage with contemporary
          design, we create pieces that express confidence, individuality, and
          timeless sophistication.
        </p>

        <p className="mt-5 text-sm leading-8 text-neutral-600">
          Every piece tells a story of identity, craftsmanship, and the art of
          dressing well.
        </p>

        <Link
          href="/about"
          className="mt-9 inline-block border-b border-neutral-800 pb-2 text-xs uppercase tracking-[0.2em] transition-opacity hover:opacity-60"
        >
          Discover Our Story
        </Link>
      </div>
    </section>
  );
};
