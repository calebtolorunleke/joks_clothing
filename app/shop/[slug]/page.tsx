import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGallery from "@/components/ProductGallery";
import RelatedProducts from "@/components/RelatedProducts";
import ProductOptions from "@/components/ProductOptions";
import CartLink from "@/components/CartLink";

const products = [
  {
    slug: "the-royal-agbada",
    name: "The Royal Agbada",
    category: "Traditional Collection",
    image: "/product-agbada.jpeg",
    description:
      "A distinguished traditional silhouette designed to make a confident statement. The Royal Agbada celebrates timeless African elegance with a presence that feels both refined and unforgettable.",
    details: [
      "Traditional-inspired silhouette",
      "Designed for special occasions",
      "Customisation enquiries welcome",
    ],
  },
  {
    slug: "the-classic-senator",
    name: "The Classic Senator",
    category: "Senator Collection",
    image: "/product-senator.jpeg",
    description:
      "A refined take on a timeless menswear staple. The Classic Senator brings together understated elegance and a polished look for the modern gentleman.",
    details: [
      "Classic Senator-inspired styling",
      "Designed for versatile occasions",
      "Customisation enquiries welcome",
    ],
  },
  {
    slug: "the-signature-kaftan",
    name: "The Signature Kaftan",
    category: "Kaftan Collection",
    image: "/product-kaftan.jpeg",
    description:
      "An effortless silhouette with a considered finish. The Signature Kaftan is designed for ease, confidence and quiet sophistication.",
    details: [
      "Contemporary kaftan styling",
      "Designed for comfort and elegance",
      "Customisation enquiries welcome",
    ],
  },
  {
    slug: "the-modern-two-piece",
    name: "The Modern Two-Piece",
    category: "Contemporary Collection",
    image: "/product-two-piece.jpeg",
    description:
      "A contemporary two-piece look that brings versatility and a polished finish to modern dressing. A confident expression of effortless style.",
    details: [
      "Contemporary two-piece styling",
      "Versatile modern look",
      "Customisation enquiries welcome",
    ],
  },
  {
    slug: "the-signature-accessories",
    name: "The Signature Accessories",
    category: "Accessories Collection",
    image: "/accessories.jpeg",
    description:
      "The finishing details matter. Explore accessories designed to complement your JOKS look and bring your personal style together.",
    details: [
      "Finishing touches for your look",
      "Styling options available on enquiry",
      "Contact us for current availability",
    ],
  },
];

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;

  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  const subject = encodeURIComponent(`Enquiry about ${product.name}`);

  const body = encodeURIComponent(
    `Hello JOKS Clothing,

I would like to make an enquiry about ${product.name}.

Please share more details about this piece, including pricing, sizing and availability.

Thank you.`,
  );

  // const enquiryLink = `mailto:info@joksclothing.com?subject=${subject}&body=${body}`;

  return (
    <main className="min-h-screen bg-[#f8f7f4] text-[#242321]">
      {/* Navigation */}
      <header className="border-b border-neutral-200">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-12">
          <Link href="/" className="font-serif text-2xl tracking-[0.2em]">
            JOKS
          </Link>

          <div className="flex items-center gap-6">
            <Link
              href="/shop"
              className="text-[10px] uppercase tracking-[0.2em] transition-colors hover:text-[#9b7653]"
            >
              Back to Shop
            </Link>

            <CartLink />
          </div>
        </div>
      </header>

      {/* Product Detail */}
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-12 lg:py-20">
        <div className="mb-10">
          <Link
            href="/shop"
            className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 transition-colors hover:text-black"
          >
            Shop / The JOKS Edit / {product.name}
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Product Image */}
          {/* <div className="relative aspect-[3/4] overflow-hidden bg-[#efede8]">
            <Image
              src={product.image}
              alt={`JOKS ${product.name}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div> */}

          {/* Product Image Gallery */}
          <ProductGallery
            productName={product.name}
            images={[
              product.image,
              "/first.jpeg",
              "/second.jpeg",
              "/third.jpeg",
              "/fouth.jpeg",
            ]}
          />
          {/* Product Information */}
          <div className="flex flex-col justify-center py-4 lg:py-12">
            <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#9b7653]">
              {product.category}
            </p>

            <h1 className="max-w-xl font-serif text-4xl leading-tight md:text-5xl lg:text-6xl">
              {product.name}
            </h1>

            <div className="mt-7 h-px w-16 bg-[#9b7653]" />

            <p className="mt-8 text-sm leading-8 text-neutral-600">
              {product.description}
            </p>

            <p className="mt-8 font-serif text-2xl">Price on request</p>

            <div className="mt-10 border-t border-neutral-200 pt-8">
              <h2 className="mb-6 text-[10px] uppercase tracking-[0.25em]">
                Product Details
              </h2>

              <ul className="space-y-4">
                {product.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-start gap-3 text-sm text-neutral-600"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#9b7653]" />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>

            {/* <div className="mt-12">
              <a
                href={enquiryLink}
                className="inline-flex w-full items-center justify-center bg-[#242321] px-8 py-5 text-[10px] uppercase tracking-[0.25em] text-white transition-colors duration-300 hover:bg-[#9b7653] sm:w-auto"
              >
                Enquire About This Piece
              </a>

              <p className="mt-5 text-xs leading-6 text-neutral-500">
                Contact our team for pricing, availability, sizing and
                customisation enquiries.
              </p>
            </div> */}

            {/* <ProductOptions productName={product.name} /> */}

            <ProductOptions
              productName={product.name}
              productSlug={product.slug}
              productImage={product.image}
            />
          </div>
        </div>
      </section>

      {/* Related Products */}
      <RelatedProducts currentProductSlug={product.slug} products={products} />

      {/* Return to Collection */}
      <section className="border-t border-neutral-200 px-6 py-16 text-center">
        <p className="mb-5 text-[10px] uppercase tracking-[0.25em] text-neutral-500">
          Discover More
        </p>

        <h2 className="font-serif text-3xl">Explore the JOKS Edit</h2>

        <Link
          href="/shop"
          className="mt-7 inline-block border-b border-[#9b7653] pb-2 text-[10px] uppercase tracking-[0.2em] transition-colors hover:text-[#9b7653]"
        >
          Continue Shopping
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-[#242321] px-6 py-10 text-center text-white">
        <p className="font-serif text-xl tracking-[0.2em]">JOKS</p>
        <p className="mt-3 text-[9px] uppercase tracking-[0.25em] text-neutral-400">
          Elegance in Every Detail
        </p>
      </footer>
    </main>
  );
}
