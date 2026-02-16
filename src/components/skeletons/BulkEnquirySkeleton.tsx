export default function BulkEnquirySkeleton() {
  return (
    <section className="bg-gradient-to-br from-[#FFF8F1] to-[#FFF3E0] py-20 animate-pulse">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content Skeleton */}
        <div>
          <div className="h-10 w-2/3 bg-gray-300 rounded mb-6"></div>
          <div className="h-4 w-full bg-gray-300 rounded mb-3"></div>
          <div className="h-4 w-5/6 bg-gray-300 rounded mb-3"></div>
          <div className="h-4 w-4/6 bg-gray-300 rounded mb-8"></div>

          <div className="space-y-4">
            <div className="h-4 w-1/2 bg-gray-300 rounded"></div>
            <div className="h-4 w-1/2 bg-gray-300 rounded"></div>
            <div className="h-4 w-1/2 bg-gray-300 rounded"></div>
          </div>
        </div>

        {/* Form Skeleton */}
        <div className="bg-white shadow-xl rounded-2xl p-8 space-y-4">
          <div className="h-6 w-1/3 bg-gray-300 rounded mb-4"></div>

          <div className="h-12 w-full bg-gray-300 rounded-lg"></div>
          <div className="h-12 w-full bg-gray-300 rounded-lg"></div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="h-12 w-full bg-gray-300 rounded-lg"></div>
            <div className="h-12 w-full bg-gray-300 rounded-lg"></div>
          </div>

          <div className="h-12 w-full bg-gray-300 rounded-lg"></div>
          <div className="h-24 w-full bg-gray-300 rounded-lg"></div>

          <div className="h-12 w-full bg-gray-300 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
