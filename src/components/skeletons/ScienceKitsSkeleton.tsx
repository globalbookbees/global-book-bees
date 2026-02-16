"use client";

export default function ScienceKitsSkeleton() {
  return (
    <section className="w-full py-12 lg:py-16 animate-pulse">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="mb-8">
          <div className="h-7 w-64 bg-gray-300 rounded mb-3"></div>
          <div className="h-4 w-96 bg-gray-200 rounded"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Video Skeleton */}
          <div className="aspect-[16/9] bg-gray-300 rounded-2xl"></div>

          {/* Books Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[3/4] bg-gray-300 rounded-xl"
              ></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
