"use client";

import Image from "next/image";
import Link from "next/link";

export default function CTABanner() {
  return (
    <section className="w-full py-8 lg:py-10">
      <div className="max-w-[1800px] mx-auto px-6">
        <Link
          href="/bestsellers"
          className="block relative w-full rounded-3xl overflow-hidden group"
        >
          <div className="relative w-full aspect-[16/5] sm:aspect-[16/4] lg:aspect-[16/3]">
            <Image
              src="/image1.jpeg" // from public folder
              alt="Global Book Bees Promotional Banner"
              fill
              sizes="(max-width: 768px) 100vw,
                     (max-width: 1400px) 90vw,
                     1800px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              priority={false}
            />
          </div>
        </Link>
      </div>
    </section>
  );
}
