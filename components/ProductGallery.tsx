
"use client";

import { useState } from "react";
import Image from "next/image";

type ProductGalleryProps = {
  images: string[];
  productName: string;
};

export default function ProductGallery({
  images,
  productName,
}: ProductGalleryProps) {
  const [activeImage, setActiveImage] = useState(0);

  if (!images.length) {
    return null;
  }

  return (
    <div className="w-full">
      {/* Main Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-[#efede8]">
        <Image
          key={images[activeImage]}
          src={images[activeImage]}
          alt={`${productName} - Image ${activeImage + 1}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-opacity duration-500"
        />
      </div>

      {/* Thumbnail Gallery */}
      {images.length > 1 && (
        <div className="mt-4 grid grid-cols-5 gap-3">
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setActiveImage(index)}
              aria-label={`View ${productName} image ${index + 1}`}
              aria-pressed={activeImage === index}
              className={`relative aspect-[3/4] overflow-hidden bg-[#efede8] transition-opacity duration-300 ${
                activeImage === index
                  ? "opacity-100 ring-1 ring-[#9b7653]"
                  : "opacity-60 hover:opacity-100"
              }`}
            >
              <Image
                src={image}
                alt={`${productName} thumbnail ${index + 1}`}
                fill
                sizes="120px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
