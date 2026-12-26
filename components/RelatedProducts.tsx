import Image from "next/image";
import Link from "next/link";

type RelatedProduct = {
  slug: string;
  name: string;
  category: string;
  image: string;
};

type RelatedProductsProps = {
  currentProductSlug: string;
  products: RelatedProduct[];
};

export default function RelatedProducts({
  currentProductSlug,
  products,
}: RelatedProductsProps) {
  const relatedProducts = products
    .filter((product) => product.slug !== currentProductSlug)
    .slice(0, 3);

  if (relatedProducts.length === 0) {
    return null;
  }

  return (
    <section className="border-t border-neutral-200 bg-[#f8f7f4] px-6 py-20 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="mb-4 text-[10px] uppercase tracking-[0.3em] text-[#9b7653]">
            Curated for You
          </p>

          <h2 className="font-serif text-3xl md:text-4xl">You May Also Like</h2>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-neutral-500">
            Discover more distinctive pieces from the JOKS collection,
            thoughtfully selected to complement your style.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {relatedProducts.map((product) => (
            <Link
              key={product.slug}
              href={`/shop/${product.slug}`}
              className="group block"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#efede8]">
                <Image
                  src={product.image}
                  alt={`JOKS ${product.name}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="pt-5">
                <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                  {product.category}
                </p>

                <h3 className="font-serif text-xl transition-colors group-hover:text-[#9b7653]">
                  {product.name}
                </h3>

                <p className="mt-2 text-xs text-neutral-600">
                  Price on request
                </p>

                <span className="mt-4 inline-block border-b border-neutral-400 pb-1 text-[10px] uppercase tracking-[0.2em] transition-colors group-hover:border-[#9b7653]">
                  Discover Piece
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
