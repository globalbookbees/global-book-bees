import Image from "next/image";
import Link from "next/link";
import {
  FaBookOpen,
  FaTruck,
  FaShieldAlt,
  FaUsers,
  FaArrowRight,
} from "react-icons/fa";

export default function AboutPage() {
  return (
    <main className="bg-[#e9e9e9] text-[#1F2937]">
      {/* ================= HERO / INTRO ================= */}
      <section className="max-w-screen-2xl mx-auto px-6 lg:px-8 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* LEFT CONTENT */}
          <div>
            <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
              About Us
            </h1>

            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              <span className="font-semibold text-[#1F2937]">
                Global Book Bees
              </span>{" "}
              was founded with a vision to transform how books are distributed
              across India. From academic textbooks to comics and science kits,
              we provide a diverse collection for learners of every age.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Our commitment is to authenticity, affordability and fast delivery
              — ensuring every reader gets access to genuine learning materials
              without compromise.
            </p>

            {/* STATS */}
            <div className="grid grid-cols-3 gap-8 border-t border-gray-300 pt-6">
              <div>
                <p className="text-3xl font-bold">10K+</p>
                <p className="text-sm text-gray-500">Books Delivered</p>
              </div>

              <div>
                <p className="text-3xl font-bold">500+</p>
                <p className="text-sm text-gray-500">Institutions Served</p>
              </div>

              <div>
                <p className="text-3xl font-bold">4.8★</p>
                <p className="text-sm text-gray-500">Customer Rating</p>
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/image1.jpeg"
                alt="About Global Book Bees"
                width={800}
                height={600}
                className="object-cover w-full h-full hover:scale-105 transition duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= OUR APPROACH ================= */}
      <section className="max-w-screen-2xl mx-auto px-6 lg:px-8 py-16 border-t border-gray-300">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-bold mb-6">
              Building a Modern Book Ecosystem
            </h2>

            <p className="text-gray-700 leading-relaxed mb-4">
              We combine curated selection, efficient logistics and strong
              publisher partnerships to create a seamless book buying
              experience.
            </p>

            <p className="text-gray-700 leading-relaxed">
              Whether it's an individual student or a large institution, our
              systems are designed for reliability and scalability.
            </p>
          </div>

          <div className="bg-white p-10 rounded-2xl shadow-lg hover:shadow-xl transition">
            <h3 className="text-2xl font-semibold mb-4">
              What Makes Us Different?
            </h3>

            <ul className="space-y-4 text-gray-600">
              <li className="flex justify-between items-center border-b pb-3">
                Competitive Pricing
                <FaArrowRight className="text-[#E7731E]" />
              </li>
              <li className="flex justify-between items-center border-b pb-3">
                Verified Authentic Books
                <FaArrowRight className="text-[#E7731E]" />
              </li>
              <li className="flex justify-between items-center border-b pb-3">
                Bulk & Institutional Support
                <FaArrowRight className="text-[#E7731E]" />
              </li>
              <li className="flex justify-between items-center">
                Fast & Reliable Delivery
                <FaArrowRight className="text-[#E7731E]" />
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ================= SERVICES GRID ================= */}
      <section className="max-w-screen-2xl mx-auto px-6 lg:px-8 py-16 border-t border-gray-300">
        <h2 className="text-4xl font-bold mb-12 text-center">What We Offer</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {[
            {
              icon: <FaBookOpen />,
              title: "Wide Collection",
              desc: "Academic, fiction, exam prep, comics & curated kits.",
            },
            {
              icon: <FaTruck />,
              title: "Nationwide Shipping",
              desc: "Reliable and priority dispatch across India.",
            },
            {
              icon: <FaShieldAlt />,
              title: "Authenticity Guaranteed",
              desc: "100% genuine books sourced directly.",
            },
            {
              icon: <FaUsers />,
              title: "Institutional Support",
              desc: "Dedicated bulk pricing & B2B assistance.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow hover:shadow-xl hover:-translate-y-2 transition duration-300"
            >
              <div className="text-[#E7731E] text-3xl mb-4">{item.icon}</div>
              <h4 className="text-xl font-semibold mb-3">{item.title}</h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="bg-[#1F2937] text-white py-20 mt-16">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Explore Our Collection?
          </h2>

          <Link
            href="/"
            className="inline-block bg-gradient-to-r from-[#E7731E] to-[#F9AC24] text-white px-10 py-3 rounded-full font-medium hover:scale-105 transition-all duration-300"
          >
            Shop Now
          </Link>
        </div>
      </section>
    </main>
  );
}
