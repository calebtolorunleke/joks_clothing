import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import ShoppingExperiences from "@/components/home/ShoppingExperiences";
import { ShopByCollection } from "@/components/home/ShopByCollection";
import { JoksEdit } from "@/components/home/JoksEdit";
import { OurStory } from "@/components/home/OurStory";
import BespokeDesign from "@/components/home/BespokeDesign";

const page = () => {
  return (
    <main className="min-h-screen bg-[#f8f7f4] text-[#242321]">
      {/* header */}
      <Header />
      {/* campaign hero */}
      <Hero />

      {/* two shopping experiences  */}

      <ShoppingExperiences />

      {/* shop by collection */}
      <ShopByCollection />
      {/* the joks edit */}
      <JoksEdit />

      {/* our story */}
      <OurStory />
      {/* bespoke design */}
      <BespokeDesign />
      {/* footer */}
      <Footer />
    </main>
  );
};

export default page;
