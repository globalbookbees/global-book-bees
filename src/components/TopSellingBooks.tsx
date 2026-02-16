"use client";

import Image from "next/image";
import Link from "next/link";
import { FiShoppingCart, FiHexagon } from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import { books } from "@/lib/books";
import { useHive } from "@/context/HiveContext";

export default function TopSellingBooks() {
  const { addToHive } = useHive();

  // All books in top-selling collection
  const allTopSelling = books.filter((book) =>
    book.collections.includes("top-selling")
  );

  // Show only first 6 on homepage
  const topSellingPreview = allTopSelling.slice(0, 6);

  return (
    <section className="w-full py-14 sm:py-16 lg:py-20">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* ================= SECTION HEADER ================= */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
            Top Selling Books of the Month
          </h2>

          <Link
            href="/collection/top-selling"
            className="mt-4 sm:mt-0 relative text-sm font-medium text-[#da272f] group"
          >
            View All
            <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[#da272f] transition-all duration-300 group-hover:w-full"></span>
          </Link>
        </div>

        {/* ================= BOOK GRID ================= */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {topSellingPreview.map((book) => {
            const discountPercent = Math.round(
              ((book.price - book.discountPrice) / book.price) * 100
            );

            return (
              <Link
                key={book.id}
                href={`/product/${book.slug}`}
                className="group rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full bg-white"
              >
                {/* IMAGE */}
                <div className="relative w-full aspect-[3/4] overflow-hidden">
                  <Image
                    src={book.image}
                    alt={book.title}
                    fill
                    sizes="(max-width: 768px) 50vw,
                           (max-width: 1024px) 33vw,
                           16vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Discount Badge */}
                  <span className="absolute top-3 left-3 bg-[#da272f] text-white text-xs font-semibold px-2 py-1 rounded-md shadow">
                    {discountPercent}% OFF
                  </span>

                  {/* Hive Button */}
                  <button
                    onClick={(e) => {
                      e.preventDefault(); // stop navigation
                      e.stopPropagation();
                      addToHive(book);
                    }}
                    className="absolute top-3 right-3 bg-white p-2 rounded-full shadow hover:bg-[#da272f] transition group"
                  >
                    <FiHexagon className="text-gray-700 text-sm group-hover:text-white transition" />
                  </button>
                </div>

                {/* CONTENT */}
                <div className="p-4 flex flex-col flex-1">
                  <div className="min-h-[48px]">
                    <h3 className="text-sm sm:text-base font-semibold text-gray-900 line-clamp-2 group-hover:text-[#da272f] transition">
                      {book.title}
                    </h3>
                  </div>

                  <p className="text-xs text-gray-500 mt-1">{book.author}</p>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mt-2">
                    <FaStar className="text-yellow-400 text-xs" />
                    <span className="text-xs text-gray-600">{book.rating}</span>
                  </div>

                  {/* Pricing */}
                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-base font-bold text-gray-900">
                      ₹{book.discountPrice}
                    </span>
                    <span className="text-xs line-through text-gray-400">
                      ₹{book.price}
                    </span>
                  </div>

                  {/* Shipping */}
                  <p className="text-xs text-green-600 mt-1">
                    Ships in {book.shipping}
                  </p>

                  {/* CTA */}
                  <div className="mt-auto pt-4">
                    <button
                      onClick={(e) => e.preventDefault()}
                      className="w-full flex items-center justify-center gap-2 bg-black text-white py-2 rounded-lg text-sm hover:bg-[#da272f] transition-all duration-300"
                    >
                      <FiShoppingCart className="text-sm" />
                      Add to Cart
                    </button>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
