"use client";

import Link from "next/link";
import React, { useState } from "react";
import Image from "next/image";
import CartLink from "@/components/CartLink";

const page = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const navigation = [
    { name: "Home", href: "/" },
    { name: "Collections", href: "#collections" },
    { name: "The Edit", href: "#the-edit" },
  ];

  const collections = [
    {
      name: "Agbada",
      description: "A statement of presence and tradition.",
      image: "/agbada.jpeg",
      id: "agbada",
    },
    {
      name: "Senator Wear",
      description: "Refined tailoring for the modern gentleman.",
      image: "/senator-wear.jpeg",
      id: "senator",
    },
    {
      name: "Kaftans",
      description: "Effortless sophistication, thoughtfully designed.",
      image: "/kaftans.jpeg",
      id: "kaftans",
    },
    {
      name: "Accessories",
      description: "The finishing details that complete the look.",
      image: "/accessories.jpeg",
      id: "accessories",
    },
  ];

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

  function enquiryLink(productName: string) {
    const subject = encodeURIComponent(`Enquiry about ${productName}`);
    const body = encodeURIComponent(
      `Hello JOKS Clothing,\n\nI would like to make an enquiry about ${productName}.\n\nPlease share more details about this piece, including pricing and availability.\n\nThank you.`,
    );

    return `mailto:info@joksclothing.com?subject=${subject}&body=${body}`;
  }

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((product) => product.id === activeCategory);
  return (
    <main className="min-h-screen bg-[#f8f7f4] text-[#242321]">
      <header className="border-b border-neutral-200 bg-[#f8f7f4]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link
            href="/"
            aria-label="JOKS Clothing home"
            className="flex flex-col items-center leading-none"
          >
            <span className="font-serif text-3xl font-bold tracking-[0.12em]">
              JOKS
            </span>
            <span className="mt-1 text-[9px] font-medium tracking-[0.48em]">
              CLOTHING
            </span>
          </Link>
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-10 md:flex"
          >
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-xs uppercase tracking-[0.18em] text-neutral-600 transition-colors hover:text-[#9b7653]"
              >
                {item.name}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-6">
            <CartLink />

            <a
              href="mailto:info@joksclothing.com?subject=JOKS%20Collection%20Enquiry"
              className="border border-neutral-800 px-4 py-3 text-[10px] uppercase tracking-[0.18em] transition-colors hover:bg-neutral-900 hover:text-white md:px-6"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </header>

      {/* collections section  */}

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
          Discover distinctive African menswear, where timeless cultural
          influence meets contemporary craftsmanship.
        </p>
        <a
          href="#collections"
          className="mt-9 inline-block border-b border-neutral-800 pb-2 text-[10px] uppercase tracking-[0.22em] transition-opacity hover:opacity-50"
        >
          Explore the Collections
        </a>
      </section>

      {/* modern style gallery */}
      <section className="px-6 md:px-12">
        <div className="relative mx-auto h-[380px] max-w-[1600px] overflow-hidden bg-neutral-300 md:h-[560px]">
          <Image
            src="/ready-to-wear.jpeg"
            alt="JOKS Clothing ready-to-wear collection"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/15 to-transparent" />
          <div className="absolute inset-y-0 left-0 flex max-w-xl flex-col justify-end p-8 text-white md:p-16">
            <p className="mb-4 text-[10px] uppercase tracking-[0.35em]">
              The Ready-to-Wear Edit
            </p>
            <h2 className="font-serif text-4xl leading-tight md:text-6xl">
              Modern Style.
              <br />
              Timeless Identity.
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-6 text-white/85">
              Explore pieces created for confidence, individuality and
              effortless elegance.
            </p>
            <a
              href="#pieces"
              className="mt-7 w-fit border-b border-white pb-2 text-[10px] uppercase tracking-[0.2em]"
            >
              Discover the Edit
            </a>
          </div>
        </div>
      </section>

      {/* Collections  */}
      <section
        id="collections"
        className="scroll-mt-8 px-6 md:px-12 py-20 md:py-28 "
      >
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-4 text-[10px] uppercase tracking-[0.35em] text-neutral-500">
            Explore JOKS
          </p>
          <h2 className="font-serif text-4xl md:text-5xl">
            Shop by Collection
          </h2>
          <p className="mt-4 text-sm leading-7 text-neutral-600">
            From distinguished traditional pieces to contemporary essentials,
            find a style that speaks to you.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {collections.map((collection) => (
            <button
              key={collection.id}
              type="button"
              onClick={() => {
                setActiveCategory(collection.id);
                document.getElementById("pieces")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className="group relative block h-[390px] w-full overflow-hidden bg-neutral-300 text-left"
            >
              <Image
                src={collection.image}
                alt={`JOKS ${collection.name} collection`}
                fill
                sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-white/80">
                  {collection.description}
                </p>
                <h3 className="font-serif text-3xl">{collection.name}</h3>
                <span className="mt-4 inline-block border-b border-white/80 pb-1 text-[10px] uppercase tracking-[0.2em]">
                  Explore
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* joks edit */}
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
        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`border px-5 py-3 text-[10px] uppercase tracking-[0.15em] transition-colors ${
                activeCategory === category.id
                  ? "border-[#242321] bg-[#242321] text-white"
                  : "border-neutral-300 text-neutral-600 hover:border-[#242321] hover:text-[#242321]"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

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

      {/* finishing touch  */}

      <section
        id="accessories"
        className="px-6 py-20 text-center md:px-12 md:py-28"
      >
        <p className="mb-4 text-[10px] uppercase tracking-[0.35em] text-neutral-500">
          The Finishing Touch
        </p>
        <h2 className="font-serif text-4xl md:text-5xl">Complete Your Look.</h2>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-neutral-600">
          Discover the details that bring an outfit together. Contact our team
          to enquire about available accessories and styling options.
        </p>
        <a
          href="mailto:info@joksclothing.com?subject=JOKS%20Accessories%20Enquiry"
          className="mt-8 inline-block border border-neutral-800 px-8 py-4 text-[10px] uppercase tracking-[0.2em] transition-colors hover:bg-neutral-900 hover:text-white"
        >
          Enquire About Accessories
        </a>
      </section>

      <footer className="bg-[#f8f7f4] px-6 py-10 md:px-12">
        <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-6 border-t border-neutral-200 pt-8 text-center sm:flex-row sm:text-left">
          <Link
            href="/"
            className="font-serif text-2xl font-bold tracking-widest"
          >
            JOKS
          </Link>
          <p className="text-[10px] uppercase tracking-[0.15em] text-neutral-500">
            © {new Date().getFullYear()} JOKS Clothing. All rights reserved.
          </p>
          <a
            href="mailto:info@joksclothing.com"
            className="text-xs text-neutral-600 transition-colors hover:text-black"
          >
            info@joksclothing.com
          </a>
        </div>
      </footer>
    </main>
  );
};

export default page;
