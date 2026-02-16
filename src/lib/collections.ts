export interface Collection {
  slug: string;
  title: string;
  description: string;
  seoTitle?: string;
  seoDescription?: string;
  bannerImage?: string;
  featured?: boolean;
  highlightColor?: string;
  createdAt?: string; // future sorting support
}

export const collections: Collection[] = [
  {
    slug: "top-selling",
    title: "Top Selling Books",
    description:
      "Explore our best-selling books loved by readers across India.",
    seoTitle: "Top Selling Books | Global Book Bees",
    seoDescription:
      "Browse the most popular and top-rated books available at Global Book Bees.",
    bannerImage: "/image1.jpeg",
    featured: true,
    highlightColor: "#da272f",
    createdAt: "2024-01-01",
  },

  {
    slug: "new-arrivals",
    title: "New Arrivals",
    description:
      "Discover the latest additions to our curated book collection.",
    seoTitle: "New Arrival Books | Global Book Bees",
    seoDescription:
      "Stay updated with the newest book releases across all categories.",
    bannerImage: "/image1.jpeg",
    highlightColor: "#111827",
    createdAt: "2024-03-01",
  },

  {
    slug: "science-kits",
    title: "Science Kits",
    description:
      "Hands-on learning tools and science experiment kits for students and young innovators.",
    seoTitle: "Science Kits for Students | Global Book Bees",
    seoDescription:
      "Explore interactive science kits designed for practical and engaging learning experiences.",
    bannerImage: "/image1.jpeg",
    featured: true,
    highlightColor: "#E7731E",
    createdAt: "2024-02-15",
  },

  {
    slug: "comics",
    title: "Trending Comics & Graphic Novels",
    description:
      "Explore trending comics, manga and graphic novels loved by readers.",
    seoTitle: "Trending Comics & Graphic Novels | Global Book Bees",
    seoDescription:
      "Shop the latest and most popular comics and graphic novels online.",
    bannerImage: "/image1.jpeg",
    highlightColor: "#6b21a8",
    createdAt: "2024-04-01",
  },

  {
    slug: "competitive-exams",
    title: "Competitive Exams",
    description:
      "Preparation books for UPSC, SSC, Banking, Railways and other major exams.",
    seoTitle: "Competitive Exam Books | Global Book Bees",
    seoDescription:
      "Find trusted exam preparation books and guides for all major competitive exams.",
    bannerImage: "/image1.jpeg",
    highlightColor: "#1f2937",
    createdAt: "2024-01-20",
  },

  /* ============================
     NEW: BEE EXPRESS COLLECTION
  ============================ */

  {
    slug: "bee-express",
    title: "BeeExpress – 1 Day Delivery",
    description:
      "Get your favorite books delivered within 1 day. Fastest delivery collection.",
    seoTitle: "BeeExpress 1 Day Delivery Books | Global Book Bees",
    seoDescription:
      "Shop books eligible for 1 day express delivery with BeeExpress.",
    bannerImage: "/image1.jpeg",
    featured: true,
    highlightColor: "#F9AC24",
    createdAt: "2024-05-01",
  },
];

/* ================= UTILITIES ================= */

/**
 * Get collection by slug
 */
export const getCollectionBySlug = (slug: string): Collection | undefined => {
  return collections.find((collection) => collection.slug === slug);
};

/**
 * Get featured collections (for homepage)
 */
export const getFeaturedCollections = (): Collection[] => {
  return collections.filter((collection) => collection.featured);
};

/**
 * Get all slugs (for static params in Next.js)
 */
export const getAllCollectionSlugs = (): string[] => {
  return collections.map((collection) => collection.slug);
};

/**
 * Get collections sorted by creation date (future use)
 */
export const getCollectionsSortedByDate = (): Collection[] => {
  return [...collections].sort(
    (a, b) =>
      new Date(b.createdAt || "").getTime() -
      new Date(a.createdAt || "").getTime()
  );
};
