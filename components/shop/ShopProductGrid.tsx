import Image from "next/image";
import Link from "next/link";

export type ShopProduct = {
  name: string;
  category: string;
  image: string;
  id: string;
  slug: string;
};

type ShopProductGridProps = {
  products: ShopProduct[];
};

const ShopProductGrid = ({ products }: ShopProductGridProps) => {
  return (
    <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product) => (
        <article key={product.name} id={product.id} className="scroll-mt-8">
          <Link href={`/shop/${product.slug}`} className="group block">
            <div className="relative aspect-[3/4] overflow-hidden bg-neutral-200">
              <Image
                src={product.image}
                alt={`JOKS ${product.name}`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="pt-5">
              <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                {product.category}
              </p>

              <h3 className="font-serif text-xl">{product.name}</h3>

              <p className="mt-2 text-xs text-neutral-600">
                Price on request
              </p>

              <span className="mt-4 inline-block border-b border-neutral-400 pb-1 text-[10px] uppercase tracking-[0.2em] transition-colors group-hover:border-black">
                Enquire About This Piece
              </span>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
};

export default ShopProductGrid;
