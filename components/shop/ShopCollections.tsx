import Image from "next/image";

type ShopCollectionsProps = {
  onCollectionSelect: (category: string) => void;
};

const ShopCollections = ({ onCollectionSelect }: ShopCollectionsProps) => {
  const collections = [
    {
      name: "Agbada",
      description: "A statement of presence and tradition.",
      image: "/agbada.jpeg",
      id: "agbada",
    },
    {
      name: "Senator Wear",
      description: "Refined tailoring for the modern gentleman.",
      image: "/senator-wear.jpeg",
      id: "senator",
    },
    {
      name: "Kaftans",
      description: "Effortless sophistication, thoughtfully designed.",
      image: "/kaftans.jpeg",
      id: "kaftans",
    },
    {
      name: "Accessories",
      description: "The finishing details that complete the look.",
      image: "/accessories.jpeg",
      id: "accessories",
    },
  ];

  return (
    <section
      id="collections"
      className="scroll-mt-8 px-6 py-20 md:px-12 md:py-28"
    >
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <p className="mb-4 text-[10px] uppercase tracking-[0.35em] text-neutral-500">
          Explore JOKS
        </p>

        <h2 className="font-serif text-4xl md:text-5xl">Shop by Collection</h2>

        <p className="mt-4 text-sm leading-7 text-neutral-600">
          From distinguished traditional pieces to contemporary essentials, find
          a style that speaks to you.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {collections.map((collection) => (
          <button
            key={collection.id}
            type="button"
            onClick={() => onCollectionSelect(collection.id)}
            className="group relative block h-[390px] w-full overflow-hidden bg-neutral-300 text-left"
          >
            <Image
              src={collection.image}
              alt={`JOKS ${collection.name} collection`}
              fill
              sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-7 text-white">
              <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-white/80">
                {collection.description}
              </p>

              <h3 className="font-serif text-3xl">{collection.name}</h3>

              <span className="mt-4 inline-block border-b border-white/80 pb-1 text-[10px] uppercase tracking-[0.2em]">
                Explore
              </span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};

export default ShopCollections;
