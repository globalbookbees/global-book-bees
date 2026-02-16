import { Suspense } from "react";

import Hero from "@/components/Hero";
import TopSellingBooks from "@/components/TopSellingBooks";
import CategorySection from "@/components/CategorySection";
import ScienceKitsSection from "@/components/ScienceKitsSection";
import TrustBadgesSection from "@/components/TrustBadgesSection";
import CTABanner from "@/components/CTABanner";
import TopComicsSection from "@/components/TopComicsSection";
import OffersSection from "@/components/OffersSection";
import BlogSection from "@/components/BlogSection";
import BulkEnquiry from "@/components/BulkEnquiry";

/* Skeletons */
import TopSellingSkeleton from "@/components/skeletons/TopSellingSkeleton";
import CategorySkeleton from "@/components/skeletons/CategorySkeleton";
import ScienceKitsSkeleton from "@/components/skeletons/ScienceKitsSkeleton";
import ComicsSkeleton from "@/components/skeletons/ComicsSkeleton";
import BlogSkeleton from "@/components/skeletons/BlogSkeleton";
import BulkEnquirySkeleton from "@/components/skeletons/BulkEnquirySkeleton";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      {/* ================= HERO ================= */}
      <Hero />

      {/* ================= TOP SELLING ================= */}
      <Suspense fallback={<TopSellingSkeleton />}>
        <TopSellingBooks />
      </Suspense>

      {/* ================= CATEGORIES ================= */}
      <Suspense fallback={<CategorySkeleton />}>
        <CategorySection />
      </Suspense>

      {/* ================= SCIENCE KITS ================= */}
      <Suspense fallback={<ScienceKitsSkeleton />}>
        <ScienceKitsSection />
      </Suspense>

      {/* ================= TRUST SECTION ================= */}
      <TrustBadgesSection />

      {/* ================= CTA PROMO ================= */}
      <CTABanner />

      {/* ================= COMICS ================= */}
      <Suspense fallback={<ComicsSkeleton />}>
        <TopComicsSection />
      </Suspense>

      {/* ================= OFFERS ================= */}
      <OffersSection />

      {/* ================= BLOG ================= */}
      <Suspense fallback={<BlogSkeleton />}>
        <BlogSection />
      </Suspense>

      {/* ================= BULK ENQUIRY ================= */}
      <Suspense fallback={<BulkEnquirySkeleton />}>
        <BulkEnquiry />
      </Suspense>
    </main>
  );
}
