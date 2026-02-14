"use client";

import Image from "next/image";
import Link from "next/link";

const blogs = [
  {
    id: 1,
    title: "Top 10 Books Everyone Should Read This Year",
    excerpt:
      "Discover the most impactful fiction and non-fiction books trending this year among readers.",
    image: "/image1.jpeg",
    category: "Reading Guide",
    link: "/blog/top-10-books",
  },
  {
    id: 2,
    title: "How Science Kits Improve Practical Learning",
    excerpt:
      "Hands-on experiments help build real understanding. Explore how science kits transform education.",
    image: "/image2.jpeg",
    category: "Education",
    link: "/blog/science-kits-learning",
  },
  {
    id: 3,
    title: "Why Comics Are More Than Just Entertainment",
    excerpt:
      "Graphic novels and comics are shaping modern storytelling and inspiring young readers.",
    image: "/image1.jpeg",
    category: "Comics",
    link: "/blog/comics-storytelling",
  },
];

export default function BlogSection() {
  return (
    <section className="w-full py-12 lg:py-16">
      <div className="max-w-[1800px] mx-auto px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
            From Our Blog
          </h2>

          <Link
            href="/blog"
            className="relative text-sm font-medium text-[#da272f] group"
          >
            View All
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-[#da272f] transition-all duration-300 group-hover:w-full"></span>
          </Link>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <Link
              key={blog.id}
              href={blog.link}
              className="group bg-white rounded-xl shadow-sm hover:shadow-md transition duration-300 overflow-hidden flex flex-col"
            >
              {/* Image */}
              <div className="relative w-full aspect-[16/9]">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  sizes="(max-width: 768px) 100vw,
                         (max-width: 1024px) 50vw,
                         33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <span className="text-xs font-medium text-[#da272f] uppercase tracking-wide">
                  {blog.category}
                </span>

                <h3 className="mt-3 text-lg font-semibold text-gray-900 line-clamp-2">
                  {blog.title}
                </h3>

                <p className="mt-3 text-sm text-gray-600 line-clamp-3 flex-1">
                  {blog.excerpt}
                </p>

                <span className="mt-4 text-sm font-medium text-gray-900 group-hover:text-[#da272f] transition">
                  Read More →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
