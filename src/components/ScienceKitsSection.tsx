"use client";

import Image from "next/image";
import Link from "next/link";
import { FiHexagon } from "react-icons/fi";
import { books } from "@/lib/books";
import { useHive } from "@/context/HiveContext";

export default function ScienceKitsSection() {
  const { addToHive } = useHive();

  // Get books belonging to science-kits collection
  const scienceKits = books
    .filter((book) => book.collections.includes("science-kits"))
    .slice(0, 6);

  return (
    <section className="w-full py-14 lg:py-20">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* ================= HEADER ================= */}
        <div className="mb-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
              Explore Science Kits
            </h2>
            <p className="mt-3 text-gray-600 text-sm sm:text-base max-w-2xl">
              Hands-on learning experiences designed to spark curiosity and
              build practical knowledge through interactive STEM kits.
            </p>
          </div>

          <Link
            href="/collection/science-kits"
            className="relative text-sm font-medium text-gray-900 group self-start sm:self-auto"
          >
            View All Science Kits
            <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-gray-900 transition-all duration-300 group-hover:w-full"></span>
          </Link>
        </div>

        {/* ================= MAIN GRID ================= */}
        <div className="grid lg:grid-cols-2 gap-10 items-stretch">
          {/* ================= LEFT VIDEO ================= */}
          <div className="relative rounded-2xl overflow-hidden shadow-lg min-h-[420px] lg:min-h-full">
            <video
              src="/video3.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-black/30"></div>

            <div className="absolute bottom-8 left-8 text-white max-w-md">
              <h3 className="text-xl sm:text-2xl font-semibold mb-2">
                Learn by Doing
              </h3>
              <p className="text-sm opacity-90">
                Explore real-world science experiments and interactive kits for
                young innovators.
              </p>
            </div>
          </div>

          {/* ================= RIGHT BOOK GRID ================= */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
            {scienceKits.map((book) => (
              <Link
                key={book.id}
                href={`/product/${book.slug}`}
                className="group relative rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 bg-white"
              >
                {/* IMAGE */}
                <div className="relative w-full aspect-[3/4] overflow-hidden">
                  <Image
                    src={book.image}
                    alt={book.title}
                    fill
                    sizes="(max-width: 640px) 50vw,
                           (max-width: 1024px) 33vw,
                           20vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Hive Button */}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      addToHive(book);
                    }}
                    className="absolute top-3 right-3 bg-white p-2 rounded-full shadow hover:bg-[#da272f] transition group"
                  >
                    <FiHexagon className="text-gray-700 text-sm group-hover:text-white transition" />
                  </button>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition duration-300"></div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
