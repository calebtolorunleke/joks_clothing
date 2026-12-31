import Image from "next/image";
import Link from "next/link";
import React from "react";

const BespokeDesign = () => {
  return (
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
  );
};

export default BespokeDesign;
