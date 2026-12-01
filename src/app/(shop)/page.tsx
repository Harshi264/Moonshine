import { Container } from "@/components/shop/Container";
import { CategoryTiles } from "./_components/CategoryTiles";
import { CustomOrderCta } from "./_components/CustomOrderCta";
import { FeaturedReviews } from "./_components/FeaturedReviews";
import { HomeHero } from "./_components/HomeHero";
import { ProductShelf } from "./_components/ProductShelf";
import { SalePromo } from "./_components/SalePromo";
import { ValueProps } from "./_components/ValueProps";

export default function HomePage() {
  return (
    <div className="space-y-16 pb-16 sm:space-y-24 sm:pb-24">
      <HomeHero />
      <Container className="space-y-16 sm:space-y-24">
        <ValueProps />
        <CategoryTiles />
        <ProductShelf
          id="featured"
          eyebrow="Studio favourites"
          title="Featured creations"
          description="Handpicked pieces we are proudest of this season."
          query={{ featured: true, limit: 4 }}
          viewAllHref="/catalogue"
          emptyTitle="No featured pieces right now"
        />
        <SalePromo />
        <ProductShelf
          id="bestsellers"
          eyebrow="Customer favourites"
          title="Our bestsellers"
          description="Most loved by our Instagram community and candle enthusiasts."
          query={{ bestseller: true, limit: 4 }}
          viewAllHref="/catalogue?sort=popular"
          emptyTitle="Bestsellers are restocking"
        />
        <ProductShelf
          id="new-arrivals"
          eyebrow="Just poured"
          title="New arrivals"
          query={{ newArrival: true, limit: 8 }}
          viewAllHref="/catalogue?category=new-arrivals"
          emptyTitle="New pieces are on the way"
          layout="strip"
        />
        <FeaturedReviews />
        <CustomOrderCta />
      </Container>
    </div>
  );
}
