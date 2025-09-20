import { Skeleton } from "../../ui/skelton";

export function CalendarScheduleSkeleton({ itemsCount = 5 }) {
  return (
    <div className="bg-white text-black rounded-2xl flex flex-col items-center p-4 space-y-4">
      {/* Calendar Skeleton */}
      <Skeleton className="h-64 w-full rounded-xl bg-gray-200 dark:bg-gray-600" />

      {/* Schedule items */}
      <div className="space-y-3 border-t py-4 w-full">
        {Array.from({ length: itemsCount }).map((_, index) => (
          <div key={index} className="flex items-center w-full px-3 sm:px-5 space-x-3">
            {/* Date circle skeleton */}
            <Skeleton className="h-6 w-6 rounded-full bg-gray-300 dark:bg-gray-600" />

            {/* Title skeleton */}
            <div className="flex-1">
              <Skeleton className="h-4 w-3/4 rounded-md bg-gray-300 dark:bg-gray-500" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
