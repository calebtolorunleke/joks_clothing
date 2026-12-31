import Image from "next/image";
import React from "react";

const ShopModernStyleGallery = () => {
  return (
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
            Explore pieces created for confidence, individuality and effortless
            elegance.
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
  );
};

export default ShopModernStyleGallery;
