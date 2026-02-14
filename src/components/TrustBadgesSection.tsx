"use client";

import { useEffect, useRef, useState } from "react";

export default function TrustBadgesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="w-full py-6 lg:py-8">
      <div
        ref={ref}
        className={`grid grid-cols-2 md:grid-cols-4 gap-8 text-center transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        {/* Secure Payments */}
        <div className="flex flex-col items-center group transition-transform duration-300 hover:-translate-y-1">
          <svg
            className="w-8 h-8 text-gray-800 transition-all duration-300 group-hover:text-[#da272f] group-hover:scale-110"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            {/* Shield */}
            <path d="M12 3l7 4v5c0 5-3 8-7 9-4-1-7-4-7-9V7l7-4z" />
            {/* Check */}
            <path d="M9 12l2 2 4-4" />
          </svg>

          <h4 className="mt-3 font-semibold text-gray-900">Secure Payments</h4>
          <p className="text-sm text-gray-500 mt-1">
            100% safe & encrypted checkout
          </p>
        </div>

        {/* Fast Delivery */}
        <div className="flex flex-col items-center group transition-transform duration-300 hover:-translate-y-1">
          <svg
            className="w-8 h-8 text-gray-800 transition-all duration-300 group-hover:text-[#da272f] group-hover:scale-110"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            viewBox="0 0 24 24"
          >
            <path d="M3 7h13v10H3z" />
            <path d="M16 10h4l1 2v5h-5z" />
            <circle cx="7" cy="17" r="1.5" />
            <circle cx="18" cy="17" r="1.5" />
          </svg>
          <h4 className="mt-3 font-semibold text-gray-900">Fast Delivery</h4>
          <p className="text-sm text-gray-500 mt-1">
            Quick dispatch & doorstep shipping
          </p>
        </div>

        {/* Authentic Products */}
        <div className="flex flex-col items-center group transition-transform duration-300 hover:-translate-y-1">
          <svg
            className="w-8 h-8 text-gray-800 transition-all duration-300 group-hover:text-[#da272f] group-hover:scale-110"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            viewBox="0 0 24 24"
          >
            <path d="M12 8l4 4-4 4-4-4 4-4z" />
            <path d="M12 2v6" />
            <path d="M12 16v6" />
          </svg>
          <h4 className="mt-3 font-semibold text-gray-900">
            Authentic Products
          </h4>
          <p className="text-sm text-gray-500 mt-1">
            Genuine books & certified kits
          </p>
        </div>

        {/* Trusted by Readers */}
        <div className="flex flex-col items-center group transition-transform duration-300 hover:-translate-y-1">
          <svg
            className="w-8 h-8 text-gray-800 transition-all duration-300 group-hover:text-[#da272f] group-hover:scale-110"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            {/* Left Person */}
            <circle cx="9" cy="8" r="2.5" />
            <path d="M4 20c0-3 2.5-5 5-5" />

            {/* Right Person */}
            <circle cx="16" cy="9" r="2.5" />
            <path d="M12 20c0-3 2.5-5 5-5" />
          </svg>

          <h4 className="mt-3 font-semibold text-gray-900">
            Trusted by Readers
          </h4>
          <p className="text-sm text-gray-500 mt-1">
            Loved by thousands nationwide
          </p>
        </div>
      </div>
    </section>
  );
}
