import Image from "next/image";
import React from "react";

const Hero = () => {
  return (
    <section className="relative flex min-h-screen items-end overflow-hidden bg-[#77736c]">
      <Image
        src="/joks-campaign.jpeg"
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
  );
};

export default Hero;
