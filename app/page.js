import Hero from "@/components/space/Hero";
import Collections from "@/components/space/Collections";
import Vitrine from "@/components/space/Vitrine";
import Categories from "@/components/space/Categories";
import OrdersAssist from "@/components/space/OrdersAssist";
import Reviews from "@/components/space/Reviews";
import Faq from "@/components/space/Faq";

export default function Home() {
  return (
    <>
      <Hero />
      <Collections />
      <Vitrine />
      <Categories />
      <OrdersAssist />
      <Reviews />
      <Faq />
    </>
  );
}
