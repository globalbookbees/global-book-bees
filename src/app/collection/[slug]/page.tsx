"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { books } from "@/lib/books";
import { getCollectionBySlug } from "@/lib/collections";

export default function CollectionPage() {
  const params = useParams();
  const slug = params.slug as string;

  const collection = getCollectionBySlug(slug);
  if (!collection) notFound();

  /* ================= STATE ================= */
  const [sortOption, setSortOption] = useState("relevance");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedPrices, setSelectedPrices] = useState<string[]>([]);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  /* ================= FILTER BASE ================= */
  const baseBooks = books.filter((book) => book.collections.includes(slug));

  const availableCategories = Array.from(
    new Set(baseBooks.map((book) => book.category))
  );

  /* ================= FILTER + SORT ================= */
  const collectionBooks = useMemo(() => {
    let filtered = [...baseBooks];

    if (selectedCategories.length > 0) {
      filtered = filtered.filter((book) =>
        selectedCategories.includes(book.category)
      );
    }

    if (selectedPrices.length > 0) {
      filtered = filtered.filter((book) =>
        selectedPrices.some((range) => {
          if (range === "under-500") return book.discountPrice < 500;
          if (range === "500-1000")
            return book.discountPrice >= 500 && book.discountPrice <= 1000;
          if (range === "above-1000") return book.discountPrice > 1000;
          return false;
        })
      );
    }

    switch (sortOption) {
      case "low-high":
        return filtered.sort((a, b) => a.discountPrice - b.discountPrice);
      case "high-low":
        return filtered.sort((a, b) => b.discountPrice - a.discountPrice);
      case "newest":
        return filtered.sort((a, b) => b.id - a.id);
      case "rating":
        return filtered.sort((a, b) => b.rating - a.rating);
      case "discount":
        return filtered.sort(
          (a, b) => b.price - b.discountPrice - (a.price - a.discountPrice)
        );
      default:
        return filtered;
    }
  }, [baseBooks, sortOption, selectedCategories, selectedPrices]);

  /* ================= HANDLERS ================= */
  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const togglePrice = (range: string) => {
    setSelectedPrices((prev) =>
      prev.includes(range) ? prev.filter((r) => r !== range) : [...prev, range]
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedPrices([]);
  };

  const activeFiltersCount = selectedCategories.length + selectedPrices.length;

  return (
    <main className="bg-[#e9e9e9] min-h-screen">
      {/* ================= COLLECTION HERO ================= */}
      {collection.bannerImage && (
        <div
          className="relative h-52 md:h-64 flex items-center justify-center text-white"
          style={{
            backgroundColor: collection.highlightColor || "#111",
          }}
        >
          <Image
            src={collection.bannerImage}
            alt={collection.title}
            fill
            className="object-cover opacity-20"
          />
          <div className="relative z-10 text-center">
            <h1 className="text-3xl md:text-4xl font-bold">
              {collection.title}
            </h1>
            <p className="text-sm mt-2 max-w-2xl mx-auto">
              {collection.description}
            </p>
          </div>
        </div>
      )}

      <section className="max-w-screen-2xl mx-auto px-6 lg:px-8 py-10">
        {/* ================= TOP BAR ================= */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-6 gap-4">
          <div className="text-sm text-gray-600">
            <Link href="/" className="hover:text-black transition">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="font-medium text-black">{collection.title}</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden bg-white px-4 py-2 rounded-md border text-sm"
            >
              Filters ({activeFiltersCount})
            </button>

            <span className="text-sm text-gray-600">
              {collectionBooks.length} Products
            </span>

            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="border border-gray-300 px-4 py-2 rounded-md bg-white text-sm"
            >
              <option value="relevance">Relevance</option>
              <option value="newest">Newest First</option>
              <option value="rating">Top Rated</option>
              <option value="discount">Highest Discount</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* ================= ACTIVE FILTER CHIPS ================= */}
        {activeFiltersCount > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {[...selectedCategories, ...selectedPrices].map((item) => (
              <span
                key={item}
                className="bg-black text-white text-xs px-3 py-1 rounded-full cursor-pointer"
                onClick={() =>
                  selectedCategories.includes(item)
                    ? toggleCategory(item)
                    : togglePrice(item)
                }
              >
                {item} ✕
              </span>
            ))}
            <button
              onClick={clearFilters}
              className="text-xs underline text-gray-600"
            >
              Clear All
            </button>
          </div>
        )}

        {/* ================= GRID ================= */}
        <div className="grid lg:grid-cols-5 gap-10">
          {/* ================= DESKTOP FILTER ================= */}
          <aside className="hidden lg:block bg-white p-6 rounded-xl shadow h-fit sticky top-24">
            <h2 className="font-semibold text-lg mb-6">Filters</h2>

            {/* Category */}
            <div className="mb-8">
              <h3 className="text-sm font-medium mb-3">Category</h3>
              <div className="space-y-2 text-sm">
                {availableCategories.map((category) => (
                  <label key={category} className="flex gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(category)}
                      onChange={() => toggleCategory(category)}
                    />
                    {category}
                  </label>
                ))}
              </div>
            </div>

            {/* Price */}
            <div>
              <h3 className="text-sm font-medium mb-3">Price</h3>
              <div className="space-y-2 text-sm">
                {[
                  { label: "Under ₹500", value: "under-500" },
                  { label: "₹500 - ₹1000", value: "500-1000" },
                  { label: "Above ₹1000", value: "above-1000" },
                ].map((price) => (
                  <label
                    key={price.value}
                    className="flex gap-2 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedPrices.includes(price.value)}
                      onChange={() => togglePrice(price.value)}
                    />
                    {price.label}
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* ================= PRODUCTS ================= */}
          <div className="lg:col-span-4">
            {collectionBooks.length === 0 ? (
              <div className="bg-white p-10 rounded-xl shadow text-center">
                <p className="text-gray-600">No products found.</p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8">
                {collectionBooks.map((book) => {
                  const discountPercent = Math.round(
                    ((book.price - book.discountPrice) / book.price) * 100
                  );

                  return (
                    <Link
                      key={book.id}
                      href={`/product/${book.slug}`}
                      className="bg-white rounded-xl shadow hover:shadow-xl transition duration-300 p-4 block"
                    >
                      <div className="relative h-64 mb-4 overflow-hidden rounded-lg">
                        <Image
                          src={book.image}
                          alt={book.title}
                          fill
                          className="object-cover hover:scale-105 transition duration-500"
                        />
                        <span className="absolute top-3 left-3 bg-[#da272f] text-white text-xs px-2 py-1 rounded">
                          {discountPercent}% OFF
                        </span>
                      </div>

                      <h3 className="font-semibold text-sm mb-1 line-clamp-2">
                        {book.title}
                      </h3>

                      <p className="text-xs text-gray-500 mb-2">
                        {book.author}
                      </p>

                      <div className="flex items-center gap-2 mb-4">
                        <span className="font-bold text-[#E7731E]">
                          ₹{book.discountPrice}
                        </span>
                        <span className="text-xs line-through text-gray-400">
                          ₹{book.price}
                        </span>
                      </div>

                      <button
                        onClick={(e) => e.preventDefault()}
                        className="w-full bg-black text-white text-xs py-2 rounded-md hover:bg-[#da272f] transition"
                      >
                        ADD TO CART
                      </button>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
