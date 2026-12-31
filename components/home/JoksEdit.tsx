import Image from "next/image";
import Link from "next/link";
import React from "react";

export const JoksEdit = () => {
  const products = [
    {
      slug: "the-royal-agbada",
      name: "The Royal Agbada",
      category: "Traditional Collection",
      image: "/product-agbada.jpeg",
    },
    {
      slug: "the-classic-senator",
      name: "The Classic Senator",
      category: "Senator Collection",
      image: "/product-senator.jpeg",
    },
    {
      slug: "the-signature-kaftan",
      name: "The Signature Kaftan",
      category: "Kaftan Collection",
      image: "/product-kaftan.jpeg",
    },
    {
      slug: "the-modern-two-piece",
      name: "The Modern Two-Piece",
      category: "Contemporary Collection",
      image: "/product-two-piece.jpeg",
    },
  ];

  return (
    <section className="px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <p className="mb-4 text-xs uppercase tracking-[0.35em] text-neutral-500">
          Curated for the Modern Gentleman
        </p>
        <h2 className="font-serif text-4xl md:text-5xl">The JOKS Edit</h2>
        <p className="mt-4 text-sm leading-7 text-neutral-600">
          Distinctive African menswear. Timeless style. Exceptional
          craftsmanship
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <Link
            key={product.slug}
            href={`/shop/${product.slug}`}
            className="group block"
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-neutral-200">
              <Image
                src={product.image}
                alt={`JOKS ${product.name}`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="pt-5">
              <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                {product.category}
              </p>

              <h3 className="font-serif text-xl">{product.name}</h3>

              <p className="mt-2 text-xs text-neutral-600">Price on request</p>

              <span className="mt-4 inline-block border-b border-neutral-400 pb-1 text-[10px] uppercase tracking-[0.2em] transition-colors group-hover:border-black">
                Discover Piece
              </span>
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-16 text-center">
        <Link
          href="/shop"
          className="inline-block border border-neutral-800 px-10 py-4 text-[10px] uppercase tracking-[0.25em] transition-colors hover:bg-neutral-900 hover:text-white"
        >
          Explore All Pieces
        </Link>
      </div>
    </section>
  );
};
