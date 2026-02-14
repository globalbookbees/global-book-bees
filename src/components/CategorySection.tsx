"use client";

import Image from "next/image";
import Link from "next/link";

const categories = [
  { name: "Fiction", image: "/image1.jpeg", link: "/fiction" },
  { name: "Non-Fiction", image: "/image2.jpeg", link: "/non-fiction" },
  { name: "Science Kits", image: "/image1.jpeg", link: "/science-kits" },
  { name: "Children's Books", image: "/image2.jpeg", link: "/childrens-books" },
  { name: "Comics", image: "/image1.jpeg", link: "/comics" },
  { name: "DIY Kits", image: "/image2.jpeg", link: "/diy-kits" },
];

export default function CategorySection() {
  return (
    <section
      className="w-full py-10 sm:py-12 lg:py-14"
      aria-labelledby="category-heading"
    >
      {/* SEO Heading */}
      <header className="mb-8">
        <h2
          id="category-heading"
          className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900"
        >
          Shop Books by Category
        </h2>
        <p className="mt-2 text-gray-600 text-sm sm:text-base max-w-2xl">
          Explore fiction, non-fiction, science kits, comics and DIY collections
          curated for readers of all ages.
        </p>
      </header>

      {/* GRID */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
        {categories.map((category, index) => (
          <Link
            key={index}
            href={category.link}
            title={`Shop ${category.name} Books Online`}
            className="group relative overflow-hidden rounded-xl shadow-sm hover:shadow-lg transition-all duration-300"
          >
            <div className="relative w-full aspect-square">
              <Image
                src={category.image}
                alt={`${category.name} Books Online at Global Book Bees`}
                fill
                sizes="(max-width: 768px) 50vw,
                       (max-width: 1024px) 33vw,
                       (max-width: 1536px) 25vw,
                       16vw"
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />

              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition" />

              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="text-white text-sm sm:text-base lg:text-lg font-semibold tracking-wide text-center px-2">
                  {category.name}
                </h3>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
