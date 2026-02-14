"use client";

import Image from "next/image";
import { FiShoppingCart, FiHexagon } from "react-icons/fi";
import { FaStar } from "react-icons/fa";

const books = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    image: "/image1.jpeg",
    price: 599,
    discountPrice: 399,
    rating: 4.8,
    shipping: "1–2 Days",
  },
  {
    id: 2,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    image: "/image2.jpeg",
    price: 699,
    discountPrice: 459,
    rating: 4.7,
    shipping: "2–3 Days",
  },
  {
    id: 3,
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    image: "/image1.jpeg",
    price: 499,
    discountPrice: 349,
    rating: 4.6,
    shipping: "1–3 Days",
  },
  {
    id: 4,
    title: "Ikigai",
    author: "Héctor García",
    image: "/image2.jpeg",
    price: 550,
    discountPrice: 389,
    rating: 4.5,
    shipping: "2 Days",
  },
  {
    id: 5,
    title: "The Alchemist",
    author: "Paulo Coelho",
    image: "/image1.jpeg",
    price: 499,
    discountPrice: 359,
    rating: 4.6,
    shipping: "1–2 Days",
  },
  {
    id: 6,
    title: "Deep Work",
    author: "Cal Newport",
    image: "/image2.jpeg",
    price: 650,
    discountPrice: 479,
    rating: 4.7,
    shipping: "2 Days",
  },
];

export default function TopSellingBooks() {
  return (
    <section className="w-full py-14 sm:py-16 lg:py-20">
      {/* SECTION HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-10">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
          Top Selling Books of the Month
        </h2>

        <button className="mt-4 sm:mt-0 relative text-sm font-medium text-[#da272f] group">
          View All
          <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[#da272f] transition-all duration-300 group-hover:w-full"></span>
        </button>
      </div>

      {/* BOOK GRID */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {books.map((book) => {
          const discountPercent = Math.round(
            ((book.price - book.discountPrice) / book.price) * 100
          );

          return (
            <div
              key={book.id}
              className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col h-full"
            >
              {/* IMAGE */}
              <div className="relative w-full aspect-[3/4] overflow-hidden">
                <Image
                  src={book.image}
                  alt={book.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />

                <span className="absolute top-3 left-3 bg-[#da272f] text-white text-xs font-semibold px-2 py-1 rounded shadow">
                  {discountPercent}% OFF
                </span>

                <button className="absolute top-3 right-3 bg-white/90 backdrop-blur p-2 rounded-full shadow hover:bg-gray-100 transition">
                  <FiHexagon className="text-gray-700 text-sm group-hover:text-[#da272f] transition" />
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

                <div className="flex items-center gap-1 mt-2">
                  <FaStar className="text-yellow-400 text-xs" />
                  <span className="text-xs text-gray-600">{book.rating}</span>
                </div>

                <div className="mt-3 flex items-center gap-2">
                  <span className="text-base font-bold text-gray-900">
                    ₹{book.discountPrice}
                  </span>
                  <span className="text-xs line-through text-gray-400">
                    ₹{book.price}
                  </span>
                </div>

                <p className="text-xs text-green-600 mt-1">
                  Ships in {book.shipping}
                </p>

                <div className="mt-auto pt-4">
                  <button className="w-full flex items-center justify-center gap-2 bg-black text-white py-2 rounded-lg text-sm hover:bg-[#da272f] transition-all duration-300">
                    <FiShoppingCart className="text-sm" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
