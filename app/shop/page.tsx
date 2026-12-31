"use client";

import React, { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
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

      <Footer />
    </main>
  );
};

export default Page;
