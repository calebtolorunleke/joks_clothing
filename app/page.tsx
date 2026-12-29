import Link from "next/link";
import React from "react";
import Image from "next/image";
import CartLink from "@/components/CartLink";

const page = () => {
  const navigation = [
    { label: "Ready-to-Wear", href: "#ready-to-wear" },
    { label: "Custom Design", href: "#custom-design" },
    { label: "Our Story", href: "#our-story" },
  ];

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
    <main className="min-h-screen bg-[#f8f7f4] text-[#242321]">
      <header className="absolute inset-x-0 top-0 z-20 text-white">
        {" "}
        <nav className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-7 md:px-12">
          <Link
            href="/"
            className="flex flex-col items-center leading-none text-white"
            aria-label="Joks Clothing home"
          >
            <span className="font-serif text-4xl font-bold tracking-[0.12em]">
              JOKS
            </span>
            <span className="mt-1 text-[9px] font-medium tracking-[0.48em]">
              CLOTHING
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-10">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-xs uppercase tracking-[0.16em] transition-opacity hover:opacity-60"
              >
                {item.label}
              </a>
            ))}
          </div>
          {/* <Link
            href="#shop"
            className="text-xs uppercase tracking-[0.16em] transition-opacity hover:opacity-60"
          >
            Shop
          </Link> */}

          <div className="flex items-center gap-6">
            <Link
              href="#shop"
              className="text-xs uppercase tracking-[0.16em] transition-opacity hover:opacity-60"
            >
              Shop
            </Link>

            <CartLink tone="light" />
          </div>
        </nav>
      </header>

      {/* campaign hero */}
      <section className="relative flex min-h-screen items-end overflow-hidden bg-[#77736c]">
        <Image
          src="/joks-campaigns.jpeg"
          alt="Joks Clothing luxury fashion campaign featuring elegant contemporary looks"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />{" "}
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-black/10" />
        <div className="relative z-[1] max-w-[1600px] px-6 pb-20 text-white md:px-12 md:pb-28">
          <p className="mb-5 text-[10px] uppercase tracking-[0.5em] md:text-xs">
            The Art of Dressing
          </p>
          <h1 className="max-w-3xl font-serif text-5xl leading-[1.05] md:text-7xl lg:text-8xl ">
            Elegance in <br />
            Every Detail .
          </h1>

          <a
            href="#ready-to-wear"
            className="mt-9 inline-block border-b border-white/80 pb-2 text-xs uppercase tracking-[0.2em] transition-opacity hover:opacity-60"
          >
            Discover Joks
          </a>
        </div>
      </section>

      {/* two shopping experiences  */}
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

      {/* shop by collection */}
      <section id="collections" className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.35em] text-neutral-500">
            Discover JOKS
          </p>
          <h2 className="font-serif text-4xl md:text-5xl">
            Shop by Collection
          </h2>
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

      {/* the joks edit */}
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

                <p className="mt-2 text-xs text-neutral-600">
                  Price on request
                </p>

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

      {/* our story */}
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
            crafted African menswear. Blending cultural heritage with
            contemporary design, we create pieces that express confidence,
            individuality, and timeless sophistication.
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

      {/* bespoke design */}
      <section id="bespoke" className="bg-[#242321] text-white">
        <div className="grid md:grid-cols-2">
          <div className="flex flex-col justify-center px-6 py-20 md:px-16 lg:px-24 md:py-28">
            <p className="mb-5 text-xs uppercase tracking-[0.35em] text-neutral-400">
              Made Exclusively for You
            </p>

            <h2 className="font-serif text-4xl leading-tight md:text-5xl lg:text-6xl">
              Your Vision.
              <br />
              Our Craft.
            </h2>

            <p className="mt-7 max-w-md text-sm leading-8 text-neutral-300">
              From the perfect fit to the finest details, experience bespoke
              African menswear designed around your style, personality, and
              individuality.
            </p>

            <Link
              href="/custom-design"
              className="mt-9 inline-block w-fit border-b border-white pb-2 text-xs uppercase tracking-[0.2em] transition-opacity hover:opacity-60"
            >
              Begin Your Custom Design
            </Link>
          </div>

          <div className="relative min-h-[480px] md:min-h-[620px]">
            <Image
              src="/joks-bespoke.jpeg"
              alt="Bespoke African menswear tailoring at JOKS Clothing"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* footer */}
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
                  <Link
                    href="/shop"
                    className="transition-colors hover:text-white"
                  >
                    Shop All
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop"
                    className="transition-colors hover:text-white"
                  >
                    Ready-to-Wear
                  </Link>
                </li>
                <li>
                  <Link
                    href="/custom-design"
                    className="transition-colors hover:text-white"
                  >
                    Custom Design
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="transition-colors hover:text-white"
                  >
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
                    href="/contact"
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
            <p>
              © {new Date().getFullYear()} JOKS Clothing. All rights reserved.
            </p>

            <p>Crafted with purpose. Worn with confidence.</p>
          </div>
        </div>
      </footer>
    </main>
  );
};

export default page;
