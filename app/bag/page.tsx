"use client";

import { useCart } from "@/context/CartContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import BagLoading from "@/components/bag/BagLoading";
import BagPageHeading from "@/components/bag/BagPageHeading";
import BagItems from "@/components/bag/BagItems";
import BagQuoteSummary from "@/components/bag/BagQuoteSummary";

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
    return <BagLoading />;
  }

  return (
    <main className="flex flex-1 flex-col bg-[#f8f7f4] text-[#242321]">
      <Header variant="bag" />

      <section className="mx-auto w-full max-w-7xl flex-1 px-6 py-12 lg:px-12 lg:py-16">
        <BagPageHeading />

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_350px]">
          <BagItems
            items={items}
            cartCount={cartCount}
            onRemove={removeItem}
            onUpdateQuantity={updateQuantity}
          />

          <BagQuoteSummary
            cartCount={cartCount}
            items={items}
            enquiryLink={enquiryLink}
          />
        </div>
      </section>

      <Footer />
    </main>
  );
}
