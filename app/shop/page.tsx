import Link from "next/link";
import React from "react";

const page = () => {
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
    <main>
      <header>
        <nav>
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
        </nav>
      </header>
    </main>
  );
};

export default page;
