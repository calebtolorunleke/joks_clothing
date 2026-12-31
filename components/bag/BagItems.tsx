import Link from "next/link";
import { CartItem } from "@/context/CartContext";
import BagItem from "./BagItem";

type BagItemsProps = {
  items: CartItem[];
  cartCount: number;
  onRemove: (id: string) => void;
  onUpdateQuantity: (id: string, quantity: number) => void;
};

const BagItems = ({
  items,
  cartCount,
  onRemove,
  onUpdateQuantity,
}: BagItemsProps) => {
  return (
    <div>
      <div className="mb-6 flex items-center justify-between border-b border-neutral-200 pb-5">
        <h2 className="text-[10px] uppercase tracking-[0.2em]">
          Your Selection
        </h2>

        <span className="text-xs text-neutral-500">
          {cartCount} {cartCount === 1 ? "Item" : "Items"}
        </span>
      </div>

      {items.length === 0 ? (
        <div className="py-20 text-center">
          <h2 className="font-serif text-2xl">
            Your bag is currently empty.
          </h2>

          <p className="mt-4 text-sm text-neutral-500">
            Discover our collections and find something exceptional.
          </p>

          <Link
            href="/shop"
            className="mt-8 inline-flex bg-[#242321] px-8 py-5 text-[10px] uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#9b7653]"
          >
            Explore the Collection
          </Link>
        </div>
      ) : (
        <div className="space-y-8">
          {items.map((item) => (
            <BagItem
              key={item.id}
              item={item}
              onRemove={onRemove}
              onUpdateQuantity={onUpdateQuantity}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default BagItems;
