import Link from "next/link";
import React from "react";

const page = () => {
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
    },
    {
      name: "The Classic Senator",
      category: "Senator Collection",
      image: "/product-senator.jpeg",
      id: "senator",
    },
    {
      name: "The Signature Kaftan",
      category: "Kaftan Collection",
      image: "/product-kaftan.jpeg",
      id: "kaftans",
    },
    {
      name: "The Modern Two-Piece",
      category: "Contemporary Collection",
      image: "/product-two-piece.jpeg",
      id: "contemporary",
    },
  ];
  return (
    <main className="min-h-screen bg-[#f8f7f4] text-[#242321]">
      <header className="border-b border-neutral-200 bg-[#f8f7f4]">
        <nav className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-6 md:px-12">
          {" "}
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
          <div className="flex items-center gap-6 md:gap-10">
            <Link
              href="/"
              className="text-[10px] uppercase tracking-[0.18em] transition-opacity hover:opacity-50"
            >
              Home
            </Link>
            <Link
              href="/#our-story"
              className="hidden text-[10px] uppercase tracking-[0.18em] transition-opacity hover:opacity-50 sm:block"
            >
              Our Story
            </Link>
            <a
              href="mailto:info@joksclothing.com"
              className="border border-neutral-800 px-4 py-3 text-[10px] uppercase tracking-[0.18em] transition-colors hover:bg-neutral-900 hover:text-white md:px-6"
            >
              Get in Touch
            </a>
          </div>
        </nav>
      </header>
    </main>
  );
};

export default page;
