export default function SkeletonCard() {
  return (
    <div className="animate-pulse bg-white rounded-xl overflow-hidden shadow-sm">
      <div className="aspect-[3/4] bg-gray-200"></div>
      <div className="p-4 space-y-3">
        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
        <div className="h-4 bg-gray-200 rounded w-1/3"></div>
        <div className="h-8 bg-gray-200 rounded mt-4"></div>
      </div>
    </div>
  );
}
