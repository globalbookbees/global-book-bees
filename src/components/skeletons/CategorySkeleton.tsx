"use client";

export default function CategorySkeleton() {
  return (
    <section className="w-full py-8 sm:py-10 lg:py-12 animate-pulse">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title Skeleton */}
        <div className="h-8 w-64 bg-gray-300 rounded mb-8"></div>

        {/* Grid Skeleton */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="relative aspect-square bg-gray-300 rounded-xl overflow-hidden"
            >
              {/* Overlay fade effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-200 via-gray-300 to-gray-200 opacity-60"></div>

              {/* Fake Title Placeholder */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-4 w-20 bg-gray-400 rounded"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
