import React from "react";
import ShopCategoryFilter from "./ShopCategoryFilter";
import ShopProductGrid, { ShopProduct } from "./ShopProductGrid";

type ShopJoksEditProps = {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
};

const ShopJoksEdit = ({
  activeCategory,
  onCategoryChange,
}: ShopJoksEditProps) => {
  const products: ShopProduct[] = [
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

      <ShopProductGrid products={filteredProducts} />
    </section>
  );
};

export default ShopJoksEdit;
