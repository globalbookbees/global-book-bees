"use client";

import Image from "next/image";
import Link from "next/link";

const scienceBooks = [
  { id: 1, image: "/image1.jpeg", link: "/science-kits" },
  { id: 2, image: "/image2.jpeg", link: "/science-kits" },
  { id: 3, image: "/image1.jpeg", link: "/science-kits" },
  { id: 4, image: "/image2.jpeg", link: "/science-kits" },
  { id: 5, image: "/image1.jpeg", link: "/science-kits" },
  { id: 6, image: "/image2.jpeg", link: "/science-kits" },
];

export default function ScienceKitsSection() {
  return (
    <section className="w-full py-12 lg:py-16">
      {/* HEADER */}
      <div className="mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
            Explore Science Kits
          </h2>
          <p className="mt-2 text-gray-600 text-sm sm:text-base max-w-2xl">
            Hands-on learning experiences designed to spark curiosity and build
            practical knowledge.
          </p>
        </div>

        <Link
          href="/science-kits"
          className="relative text-sm font-medium text-gray-900 group self-start sm:self-auto"
        >
          View All Science Kits
          <span className="absolute left-0 -bottom-1 h-[1px] w-0 bg-gray-900 transition-all duration-300 group-hover:w-full"></span>
        </Link>
      </div>

      {/* MAIN GRID */}
      <div className="grid lg:grid-cols-2 gap-8 items-stretch">
        {/* LEFT VIDEO - FULL HEIGHT */}
        <div className="relative rounded-2xl overflow-hidden shadow-md h-full">
          <video
            src="/video3.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        {/* RIGHT BOOK GRID (HEIGHT DEFINES SECTION) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
          {scienceBooks.map((book) => (
            <Link
              key={book.id}
              href={book.link}
              className="relative rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="relative w-full aspect-[3/4]">
                <Image
                  src={book.image}
                  alt="Science Kit Book"
                  fill
                  sizes="(max-width: 640px) 50vw,
                         (max-width: 1024px) 33vw,
                         20vw"
                  className="object-cover hover:scale-105 transition-transform duration-400"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
