import Image from "next/image";
import Link from "next/link";
import React from "react";

export const ShopByCollection = () => {
  const collections = [
    {
      name: "Agbada",
      image: "/agbada.jpeg",
      description: "Make a statement",
    },
    {
      name: "Senator Wear",
      image: "/senator-wear.jpeg",
      description: "Modern African elegance",
    },
    {
      name: "Kaftans",
      image: "/kaftans.jpeg",
      description: "Effortless sophistication",
    },
    {
      name: "Accessories",
      image: "/accessories.jpeg",
      description: "Complete the look",
    },
  ];
  return (
    <section id="collections" className="px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <p className="mb-4 text-xs uppercase tracking-[0.35em] text-neutral-500">
          Discover JOKS
        </p>
        <h2 className="font-serif text-4xl md:text-5xl">Shop by Collection</h2>
        <p className="mt-4 text-sm leading-7 text-neutral-600">
          Collections rooted in culture. Designed for modern elegance.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {collections.map((collection) => (
          <Link
            key={collection.name}
            href="/shop"
            className="group relative block h-[420px] overflow-hidden bg-neutral-300"
          >
            <Image
              src={collection.image}
              alt={`JOKS ${collection.name} collection`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-7 text-white">
              <p className="mb-2 text-[10px] uppercase tracking-[0.25em]">
                {collection.description}
              </p>
              <h3 className="font-serif text-3xl">{collection.name}</h3>
              <span className="mt-4 inline-block border-b border-white/80 pb-1 text-[10px] uppercase tracking-[0.2em]">
                Explore Collection
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
