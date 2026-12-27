"use client";

import { useState } from "react";

type ProductOptionsProps = {
  productName: string;
};

export default function ProductOptions({ productName }: ProductOptionsProps) {
  const [size, setSize] = useState("");
  const [colour, setColour] = useState("");
  const [customisation, setCustomisation] = useState("");

  const subject = encodeURIComponent(`Custom Enquiry - ${productName}`);

  const body = encodeURIComponent(
    `Hello JOKS Clothing,

I would like to enquire about ${productName}.

My preferences:

Size: ${size || "Not specified"}
Preferred colour: ${colour || "Not specified"}

Customisation requirements:
${customisation || "None specified"}

Please share pricing, availability and further details.

Thank you.`,
  );

  const enquiryLink = `mailto:info@joksclothing.com?subject=${subject}&body=${body}`;

  return (
    <div className="mt-10 border-t border-neutral-200 pt-8">
      <h2 className="mb-2 font-serif text-2xl">Make It Yours.</h2>

      <p className="mb-8 text-xs leading-6 text-neutral-500">
        Share your preferences with our team. We will be happy to discuss
        available options and customisation.
      </p>

      {/* Size Selection */}
      <div className="mb-7">
        <label
          htmlFor="product-size"
          className="mb-3 block text-[10px] uppercase tracking-[0.2em]"
        >
          Select Your Size
        </label>

        <select
          id="product-size"
          value={size}
          onChange={(event) => setSize(event.target.value)}
          className="w-full border border-neutral-300 bg-transparent px-4 py-4 text-sm outline-none transition-colors focus:border-[#9b7653]"
        >
          <option value="">Choose a size</option>
          <option value="XS">XS</option>
          <option value="S">S</option>
          <option value="M">M</option>
          <option value="L">L</option>
          <option value="XL">XL</option>
          <option value="XXL">XXL</option>
          <option value="Custom sizing">Custom sizing</option>
        </select>
      </div>

      {/* Colour Preference */}
      <div className="mb-7">
        <label
          htmlFor="product-colour"
          className="mb-3 block text-[10px] uppercase tracking-[0.2em]"
        >
          Preferred Colour
        </label>

        <input
          id="product-colour"
          type="text"
          value={colour}
          onChange={(event) => setColour(event.target.value)}
          placeholder="e.g. Black, Navy, Cream..."
          className="w-full border border-neutral-300 bg-transparent px-4 py-4 text-sm outline-none transition-colors placeholder:text-neutral-400 focus:border-[#9b7653]"
        />
      </div>

      {/* Customisation */}
      <div className="mb-8">
        <label
          htmlFor="product-customisation"
          className="mb-3 block text-[10px] uppercase tracking-[0.2em]"
        >
          Customisation Requests
        </label>

        <textarea
          id="product-customisation"
          rows={4}
          value={customisation}
          onChange={(event) => setCustomisation(event.target.value)}
          placeholder="Tell us about your preferred fit, design or any special requirements..."
          className="w-full resize-y border border-neutral-300 bg-transparent px-4 py-4 text-sm outline-none transition-colors placeholder:text-neutral-400 focus:border-[#9b7653]"
        />
      </div>

      {/* Enquiry */}
      <a
        href={enquiryLink}
        className="inline-flex w-full items-center justify-center bg-[#242321] px-8 py-5 text-[10px] uppercase tracking-[0.25em] text-white transition-colors duration-300 hover:bg-[#9b7653]"
      >
        Send Your Enquiry
      </a>

      <p className="mt-4 text-center text-[10px] leading-5 text-neutral-500">
        Your preferences will be included in an email to JOKS Clothing.
      </p>
    </div>
  );
}
