"use client";

import Image from "next/image";
import Link from "next/link";

const offers = [
  {
    id: 1,
    image: "/image1.jpeg",
    link: "/sale",
  },
  {
    id: 2,
    image: "/image2.jpeg",
    link: "/bestsellers",
  },
  {
    id: 3,
    image: "/image1.jpeg",
    link: "/comics",
  },
];

export default function OffersSection() {
  return (
    <section className="w-full py-10 lg:py-12">
      <div className="max-w-[1800px] mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {offers.map((offer) => (
            <Link
              key={offer.id}
              href={offer.link}
              className="group relative rounded-2xl overflow-hidden"
            >
              <div className="relative w-full aspect-[16/6]">
                <Image
                  src={offer.image}
                  alt="Special Offer Banner"
                  fill
                  sizes="(max-width: 768px) 100vw,
                         (max-width: 1024px) 50vw,
                         33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
