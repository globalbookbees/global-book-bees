"use client";

import Image from "next/image";
import Link from "next/link";
import { useHive } from "@/context/HiveContext";
import { FiTrash2 } from "react-icons/fi";

export default function HivePage() {
  const { hiveItems, removeFromHive } = useHive();

  return (
    <div className="w-full min-h-[85vh] py-16">
      <div className="max-w-[1800px] mx-auto px-6">
        {/* ================= HEADER ================= */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-14 gap-6">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Your Hive
            </h1>

            <p className="text-sm text-gray-600 mt-3">
              {hiveItems.length} Saved{" "}
              {hiveItems.length === 1 ? "Item" : "Items"}
            </p>
          </div>

          {/* ✅ Only show when products exist */}
          {hiveItems.length > 0 && (
            <Link
              href="/"
              className="inline-flex items-center justify-center bg-black text-white px-6 py-3 rounded-lg text-sm font-medium hover:scale-105 transition-all duration-300 shadow-md"
            >
              Continue Shopping
            </Link>
          )}
        </div>

        {/* ================= EMPTY STATE ================= */}
        {hiveItems.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-lg p-16 text-center transition hover:shadow-2xl">
            <h2 className="text-2xl font-semibold mb-4">Your Hive is Empty</h2>

            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Start saving your favorite books and collections. Access them
              anytime from your personal Hive.
            </p>

            <Link
              href="/"
              className="px-8 py-3 rounded-lg bg-black text-white font-medium hover:scale-105 transition-all duration-300 shadow-md"
            >
              Explore Collections
            </Link>
          </div>
        ) : (
          /* ================= PRODUCT GRID ================= */
          <div className="grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8">
            {hiveItems.map((book) => (
              <div
                key={book.id}
                className="group bg-white rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col"
              >
                {/* IMAGE */}
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={book.image}
                    alt={book.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* CONTENT */}
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-semibold text-sm mb-2 line-clamp-2 group-hover:text-[#E7731E] transition">
                    {book.title}
                  </h3>

                  <p className="text-xs text-gray-500 mb-4">{book.author}</p>

                  <div className="flex items-center justify-between mt-auto">
                    <span className="font-bold text-[#E7731E] text-base">
                      ₹{book.discountPrice}
                    </span>

                    <button
                      onClick={() => removeFromHive(book.id)}
                      className="flex items-center gap-1 text-xs text-red-500 hover:text-red-600 hover:scale-105 transition-all"
                    >
                      <FiTrash2 className="text-sm" />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
