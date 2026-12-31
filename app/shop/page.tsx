"use client";

import Link from "next/link";
import React, { useState } from "react";
import { Header } from "@/components/layout/Header";
import ShopCollections from "@/components/shop/ShopCollections";
import { ShopHero } from "@/components/shop/ShopHero";
import ShopModernStyleGallery from "@/components/shop/ShopModernStyleGallery";
import ShopJoksEdit from "@/components/shop/ShopJoksEdit";
import ShopAccessories from "@/components/shop/ShopAccessories";

const Page = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  return (
    <main className="min-h-screen bg-[#f8f7f4] text-[#242321]">
      <Header variant="shop" />
      <ShopHero />
      <ShopModernStyleGallery />
      <ShopCollections
        onCollectionSelect={(category) => {
          setActiveCategory(category);
          document.getElementById("pieces")?.scrollIntoView({
            behavior: "smooth",
          });
        }}
      />

      {/* joks edit */}
      <ShopJoksEdit
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      {/* finishing touch  */}

      <ShopAccessories />

      <footer className="bg-[#f8f7f4] px-6 py-10 md:px-12">
        <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-6 border-t border-neutral-200 pt-8 text-center sm:flex-row sm:text-left">
          <Link
            href="/"
            className="font-serif text-2xl font-bold tracking-widest"
          >
            JOKS
          </Link>
          <p className="text-[10px] uppercase tracking-[0.15em] text-neutral-500">
            © 2026 JOKS Clothing. All rights reserved.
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

export default Page;
