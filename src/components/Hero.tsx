"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const slides = [
  {
    id: 1,
    image: "/image1.jpeg",
    title: "Flat 30% Off Bestsellers",
    subtitle: "Limited Time Offer on Top Titles",
    link: "/bestsellers",
  },
  {
    id: 2,
    image: "/image2.jpeg",
    title: "Explore Science Kits",
    subtitle: "Interactive Learning for Young Minds",
    link: "/science-kits",
  },
  {
    id: 3,
    image: "/image1.jpeg",
    title: "Children’s Collection",
    subtitle: "Fun, Educational & Inspiring Reads",
    link: "/childrens-books",
  },
];

function AnimatedText({ text }: { text: string }) {
  return (
    <span className="inline-block">
      {text.split("").map((char, index) => (
        <span
          key={index}
          className="inline-block transition-all duration-300 ease-out hover:-translate-y-1 hover:text-[#da272f]"
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full mt-12">
      {/* ===== BRAND + VIDEO SECTION ===== */}
      <div className="max-w-[1800px] mx-auto px-6 mb-20 grid lg:grid-cols-2 gap-12 items-center">
        {/* LEFT TEXT */}
        <div>
          <div className="text-gray-400 text-sm tracking-widest uppercase mb-6">
            Global Book Bees
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.05] text-gray-900">
            <div className="cursor-default">
              <AnimatedText text="Books for Every" />
            </div>
            <div className="text-[#da272f] cursor-default">
              <AnimatedText text="Kind of Mind" />
            </div>
          </h1>

          <p className="mt-8 max-w-2xl text-gray-600 text-lg">
            Discover fiction, non-fiction, science kits, comics and learning
            experiences curated for readers of all ages and interests.
          </p>
        </div>

        {/* RIGHT HORIZONTAL VIDEO */}
        <div className="relative w-full flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[520px] aspect-[16/9] rounded-2xl overflow-hidden shadow-lg">
            <video
              src="/video1.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* ===== HERO SLIDER BELOW ===== */}
      <div className="relative w-full h-[360px] lg:h-[420px] overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={index === 0}
              className="object-cover"
            />

            <div className="absolute inset-0 bg-black/45" />

            <div className="absolute left-12 lg:left-24 top-1/2 -translate-y-1/2 text-white max-w-xl">
              <h2 className="text-2xl lg:text-4xl font-bold mb-3">
                {slide.title}
              </h2>

              <p className="text-sm lg:text-lg mb-5 text-gray-200">
                {slide.subtitle}
              </p>

              <Link
                href={slide.link}
                className="inline-block bg-[#da272f] px-6 py-2.5 rounded-full font-medium hover:scale-105 transition-transform duration-300 shadow-md"
              >
                Shop Now
              </Link>
            </div>
          </div>
        ))}

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-3 h-3 rounded-full transition ${
                index === current ? "bg-white" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
