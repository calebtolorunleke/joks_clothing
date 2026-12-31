import React from "react";

type Category = {
  name: string;
  id: string;
};

type ShopCategoryFilterProps = {
  categories: Category[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
};

const ShopCategoryFilter = ({
  categories,
  activeCategory,
  onCategoryChange,
}: ShopCategoryFilterProps) => {
  return (
    <div className="mb-12 flex flex-wrap justify-center gap-3">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onCategoryChange(category.id)}
          className={`border px-5 py-3 text-[10px] uppercase tracking-[0.15em] transition-colors ${
            activeCategory === category.id
              ? "border-[#242321] bg-[#242321] text-white"
              : "border-neutral-300 text-neutral-600 hover:border-[#242321] hover:text-[#242321]"
          }`}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
};

export default ShopCategoryFilter;
