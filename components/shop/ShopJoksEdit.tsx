import React from "react";
import ShopCategoryFilter from "./ShopCategoryFilter";
import Link from "next/link";
import Image from "next/image";

type ShopJoksEditProps = {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
};

const ShopJoksEdit = ({
  activeCategory,
  onCategoryChange,
}: ShopJoksEditProps) => {
  const products = [
    {
      name: "The Royal Agbada",
      category: "Traditional Collection",
      image: "/product-agbada.jpeg",
      id: "agbada",
      slug: "the-royal-agbada",
    },
    {
      name: "The Classic Senator",
      category: "Senator Collection",
      image: "/product-senator.jpeg",
      id: "senator",
      slug: "the-classic-senator",
    },
    {
      name: "The Signature Kaftan",
      category: "Kaftan Collection",
      image: "/product-kaftan.jpeg",
      id: "kaftans",
      slug: "the-signature-kaftan",
    },
    {
      name: "The Modern Two-Piece",
      category: "Contemporary Collection",
      image: "/product-two-piece.jpeg",
      id: "contemporary",
      slug: "the-modern-two-piece",
    },
    {
      name: "The Signature Accessories",
      category: "Accessories Collection",
      image: "/accessories.jpeg",
      id: "accessories",
      slug: "the-signature-accessories",
    },
  ];

  const categories = [
    { name: "All Pieces", id: "all" },
    { name: "Agbada", id: "agbada" },
    { name: "Senator Wear", id: "senator" },
    { name: "Kaftans", id: "kaftans" },
    { name: "Accessories", id: "accessories" },
    { name: "Contemporary", id: "contemporary" },
  ];

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((product) => product.id === activeCategory);

  return (
    <section
      id="pieces"
      className="scroll-mt-8 bg-[#efede8] px-6 py-20 md:px-12 md:py-28"
    >
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <p className="mb-4 text-[10px] uppercase tracking-[0.35em] text-neutral-500">
          Curated for the Modern Gentleman
        </p>
        <h2 className="font-serif text-4xl md:text-5xl">The JOKS Edit</h2>
        <p className="mt-4 text-sm leading-7 text-neutral-600">
          A considered selection of distinctive pieces, defined by detail, fit
          and craftsmanship.
        </p>
      </div>

      {/* product category */}
      {/* Product filters */}
      <ShopCategoryFilter
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={onCategoryChange}
      />

      {/* Product category */}
      <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {filteredProducts.map((product) => (
          <article key={product.name} id={product.id} className="scroll-mt-8">
            <Link href={`/shop/${product.slug}`} className="group block">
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
                <p className="mt-2 text-xs text-neutral-600">
                  Price on request
                </p>
                <span className="mt-4 inline-block border-b border-neutral-400 pb-1 text-[10px] uppercase tracking-[0.2em] transition-colors group-hover:border-black">
                  Enquire About This Piece
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ShopJoksEdit;
