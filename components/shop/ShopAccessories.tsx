import React from "react";

const ShopAccessories = () => {
  return (
    <section
      id="accessories"
      className="px-6 py-20 text-center md:px-12 md:py-28"
    >
      <p className="mb-4 text-[10px] uppercase tracking-[0.35em] text-neutral-500">
        The Finishing Touch
      </p>
      <h2 className="font-serif text-4xl md:text-5xl">
        Complete Your Look.
      </h2>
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
  );
};

export default ShopAccessories;
