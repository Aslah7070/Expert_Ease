import { Skeleton } from "../../ui/skelton";

export function SlotCardSkeleton({ visibleCount = 5 }: { visibleCount?: number }) {
  return (
    <div className="w-full max-w-2xl bg-white shadow-md rounded-xl p-4 border border-gray-200">
      {/* Date Skeleton */}
      <Skeleton className="h-6 w-40 mb-3 bg-gray-200 dark:bg-gray-600 rounded-md" />

      {/* Slots Skeleton */}
      <div className="flex justify-center gap-2 overflow-x-auto">
        {Array.from({ length: visibleCount }).map((_, index) => (
          <div key={index} className="p-1 flex-shrink-0">
            <Skeleton className="h-10 w-24 bg-gray-200 dark:bg-gray-500 rounded-md" />
          </div>
        ))}
      </div>
    </div>
  );
}
