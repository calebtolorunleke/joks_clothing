"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/CartContext";

export default function ShoppingBagPage() {
  const { items, cartCount, hydrated, removeItem, updateQuantity } = useCart();

  const subject = encodeURIComponent(
    "JOKS Clothing - Shopping Bag Quote Request",
  );

  const emailBody = encodeURIComponent(
    `Hello JOKS Clothing,

I would like to request a quotation for the following items:

${items
  .map(
    (item, index) => `${index + 1}. ${item.name}
Quantity: ${item.quantity}
Size: ${item.size}
Preferred colour: ${item.colour}
Customisation: ${item.customisation}`,
  )
  .join("\n\n")}

Please share the pricing, availability and next steps.

Thank you.`,
  );

  const enquiryLink = `mailto:info@joksclothing.com?subject=${subject}&body=${emailBody}`;

  if (!hydrated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f8f7f4] text-[#242321]">
        <p className="text-[10px] uppercase tracking-[0.25em]">
          Loading your shopping bag...
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f8f7f4] text-[#242321]">
      {/* Navigation */}
      <header className="border-b border-neutral-200">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-12">
          <Link href="/" className="font-serif text-2xl tracking-[0.2em]">
            JOKS
          </Link>

          <Link
            href="/shop"
            className="text-[10px] uppercase tracking-[0.2em] transition-colors hover:text-[#9b7653]"
          >
            Continue Shopping
          </Link>
        </div>
      </header>

      {/* Page Heading */}
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-12 lg:py-16">
        <p className="mb-4 text-[10px] uppercase tracking-[0.3em] text-[#9b7653]">
          The JOKS Edit
        </p>

        <h1 className="font-serif text-4xl md:text-5xl">Your Shopping Bag</h1>

        <p className="mt-4 text-sm text-neutral-500">
          Review your selections and prepare your quotation request.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_350px]">
          {/* Bag Items */}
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
                  <article
                    key={item.id}
                    className="grid grid-cols-1 gap-6 border-b border-neutral-200 pb-8 sm:grid-cols-[150px_1fr]"
                  >
                    <div className="relative aspect-[3/4] overflow-hidden bg-[#efede8]">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="150px"
                        className="object-cover"
                      />
                    </div>

                    <div className="flex flex-col justify-between">
                      <div>
                        <p className="mb-2 text-[9px] uppercase tracking-[0.2em] text-[#9b7653]">
                          JOKS Clothing
                        </p>

                        <h3 className="font-serif text-2xl">{item.name}</h3>

                        <p className="mt-3 text-sm text-neutral-500">
                          Price on request
                        </p>

                        <div className="mt-5 space-y-2 text-xs text-neutral-600">
                          <p>
                            <span className="text-neutral-400">Size:</span>{" "}
                            {item.size}
                          </p>

                          <p>
                            <span className="text-neutral-400">Colour:</span>{" "}
                            {item.colour}
                          </p>

                          <p>
                            <span className="text-neutral-400">
                              Customisation:
                            </span>{" "}
                            {item.customisation}
                          </p>
                        </div>
                      </div>

                      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center border border-neutral-300">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            disabled={item.quantity <= 1}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="px-4 py-2 text-sm transition-colors hover:bg-[#efede8] disabled:cursor-not-allowed disabled:opacity-30"
                          >
                            −
                          </button>

                          <span className="min-w-8 text-center text-xs">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            aria-label={`Increase quantity of ${item.name}`}
                            className="px-4 py-2 text-sm transition-colors hover:bg-[#efede8]"
                          >
                            +
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="text-[9px] uppercase tracking-[0.2em] text-neutral-500 transition-colors hover:text-[#9b7653]"
                        >
                          Remove Item
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>

          {/* Quote Summary */}
          <aside className="h-fit border border-neutral-200 bg-[#efede8] p-7">
            <h2 className="font-serif text-2xl">Your Enquiry</h2>

            <div className="my-6 border-t border-neutral-300" />

            <div className="flex justify-between text-xs">
              <span className="text-neutral-500">Total Items</span>
              <span>{cartCount}</span>
            </div>

            <div className="mt-5 flex justify-between text-xs">
              <span className="text-neutral-500">Pricing</span>
              <span>On request</span>
            </div>

            <div className="my-6 border-t border-neutral-300" />

            <p className="text-xs leading-6 text-neutral-600">
              Our team will review your selections and contact you with pricing,
              availability and further details.
            </p>

            {items.length > 0 && (
              <a
                href={enquiryLink}
                className="mt-8 inline-flex w-full items-center justify-center bg-[#242321] px-5 py-5 text-center text-[10px] uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#9b7653]"
              >
                Request a Quote
              </a>
            )}

            <p className="mt-5 text-center text-[9px] leading-5 text-neutral-500">
              No payment is required at this stage.
            </p>
          </aside>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-16 bg-[#242321] px-6 py-10 text-center text-white">
        <p className="font-serif text-xl tracking-[0.2em]">JOKS</p>

        <p className="mt-3 text-[9px] uppercase tracking-[0.25em] text-neutral-400">
          Elegance in Every Detail
        </p>
      </footer>
    </main>
  );
}
