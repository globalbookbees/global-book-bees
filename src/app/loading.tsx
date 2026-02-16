export default function Loading() {
  return (
    <div className="max-w-[1800px] mx-auto px-6 py-20 space-y-12">
      <div className="h-64 bg-gray-200 rounded-xl animate-pulse"></div>

      <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-6 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="aspect-[3/4] bg-gray-200 rounded-xl animate-pulse"
          />
        ))}
      </div>
    </div>
  );
}
