"use client";

import Image from "next/image";
import { FiShoppingCart, FiHexagon } from "react-icons/fi";
import { FaStar } from "react-icons/fa";

const comics = [
  {
    id: 1,
    title: "Spider-Man: Into the Spider-Verse",
    author: "Marvel Comics",
    image: "/image1.jpeg",
    price: 799,
    discountPrice: 599,
    rating: 4.8,
    shipping: "1–2 Days",
  },
  {
    id: 2,
    title: "Batman: The Dark Knight Returns",
    author: "Frank Miller",
    image: "/image2.jpeg",
    price: 699,
    discountPrice: 499,
    rating: 4.7,
    shipping: "2–3 Days",
  },
  {
    id: 3,
    title: "Naruto Vol. 1",
    author: "Masashi Kishimoto",
    image: "/image1.jpeg",
    price: 599,
    discountPrice: 449,
    rating: 4.6,
    shipping: "1–3 Days",
  },
  {
    id: 4,
    title: "One Piece Vol. 1",
    author: "Eiichiro Oda",
    image: "/image2.jpeg",
    price: 650,
    discountPrice: 499,
    rating: 4.9,
    shipping: "2 Days",
  },
  {
    id: 5,
    title: "Avengers: Infinity War",
    author: "Marvel Studios",
    image: "/image1.jpeg",
    price: 899,
    discountPrice: 699,
    rating: 4.7,
    shipping: "1–2 Days",
  },
  {
    id: 6,
    title: "Dragon Ball Super",
    author: "Akira Toriyama",
    image: "/image2.jpeg",
    price: 750,
    discountPrice: 549,
    rating: 4.8,
    shipping: "2–3 Days",
  },
];

export default function TopComicsSection() {
  return (
    <section className="w-full py-12 lg:py-16">
      <div className="max-w-[1800px] mx-auto px-6">
        {/* SECTION HEADER */}
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
            Trending Comics & Graphic Novels
          </h2>

          <button className="relative text-sm font-medium text-[#da272f] group">
            View All
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-[#da272f] transition-all duration-300 group-hover:w-full"></span>
          </button>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {comics.map((book) => {
            const discountPercent = Math.round(
              ((book.price - book.discountPrice) / book.price) * 100
            );

            return (
              <div
                key={book.id}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition duration-300 overflow-hidden flex flex-col h-full"
              >
                {/* IMAGE */}
                <div className="relative w-full aspect-[3/4]">
                  <Image
                    src={book.image}
                    alt={book.title}
                    fill
                    sizes="(max-width: 768px) 50vw,
                           (max-width: 1024px) 25vw,
                           16vw"
                    className="object-cover"
                  />

                  <span className="absolute top-3 left-3 bg-[#da272f] text-white text-xs font-semibold px-2 py-1 rounded">
                    {discountPercent}% OFF
                  </span>

                  <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow hover:bg-gray-100 transition">
                    <FiHexagon className="text-gray-700 text-sm" />
                  </button>
                </div>

                {/* CONTENT */}
                <div className="p-4 flex flex-col flex-1">
                  <h3 className="text-sm font-semibold text-gray-900 line-clamp-2">
                    {book.title}
                  </h3>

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

                  <button className="mt-auto flex items-center justify-center gap-2 bg-black text-white py-2 rounded-lg text-sm hover:opacity-90 transition mt-4">
                    <FiShoppingCart className="text-sm" />
                    Add to Cart
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
