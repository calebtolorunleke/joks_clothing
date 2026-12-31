import { CartItem } from "@/context/CartContext";

type BagQuoteSummaryProps = {
  cartCount: number;
  items: CartItem[];
  enquiryLink: string;
};

const BagQuoteSummary = ({
  cartCount,
  items,
  enquiryLink,
}: BagQuoteSummaryProps) => {
  return (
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
  );
};

export default BagQuoteSummary;
