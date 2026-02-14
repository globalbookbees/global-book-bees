import Hero from "@/components/Hero";
import TopSellingBooks from "@/components/TopSellingBooks";
import CategorySection from "@/components/CategorySection";
import ScienceKitsSection from "@/components/ScienceKitsSection";
import TrustBadgesSection from "@/components/TrustBadgesSection";
import CTABanner from "@/components/CTABanner";
import TopComicsSection from "@/components/TopComicsSection";
import OffersSection from "@/components/OffersSection";
import BlogSection from "@/components/BlogSection";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* Top Selling Books */}
      <TopSellingBooks />

      {/* Shop by Category */}
      <CategorySection />

      {/* Science Kits */}
      <ScienceKitsSection />

      {/* Trust Badges */}
      <TrustBadgesSection />

      {/* Call to Action Banner */}
      <CTABanner />

      {/* Top Comics */}
      <TopComicsSection />

      {/* Offers Section */}
      <OffersSection />

      {/* Blog Section */}
      <BlogSection />
    </>
  );
}
