import Image from "next/image";

type BagItemProps = {
  item: {
    id: string;
    name: string;
    image: string;
    quantity: number;
    size: string;
    colour: string;
    customisation: string;
  };
  onRemove: (id: string) => void;
  onUpdateQuantity: (id: string, quantity: number) => void;
};

const BagItem = ({
  item,
  onRemove,
  onUpdateQuantity,
}: BagItemProps) => {
  return (
    <article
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
              <span className="text-neutral-400">Size:</span> {item.size}
            </p>

            <p>
              <span className="text-neutral-400">Colour:</span> {item.colour}
            </p>

            <p>
              <span className="text-neutral-400">Customisation:</span>{" "}
              {item.customisation}
            </p>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center border border-neutral-300">
            <button
              type="button"
              onClick={() =>
                onUpdateQuantity(item.id, item.quantity - 1)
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
                onUpdateQuantity(item.id, item.quantity + 1)
              }
              aria-label={`Increase quantity of ${item.name}`}
              className="px-4 py-2 text-sm transition-colors hover:bg-[#efede8]"
            >
              +
            </button>
          </div>

          <button
            type="button"
            onClick={() => onRemove(item.id)}
            className="text-[9px] uppercase tracking-[0.2em] text-neutral-500 transition-colors hover:text-[#9b7653]"
          >
            Remove Item
          </button>
        </div>
      </div>
    </article>
  );
};

export default BagItem;
