import { Skeleton } from "../../ui/skelton";

export const BookingCardSkeleton = () => {
  return (
    <div className="flex items-start gap-3 p-4 border-b">
      {/* Photo */}
      <div className="w-12 h-12 rounded-md overflow-hidden">
        <Skeleton className="w-full h-full rounded-md bg-gray-300 dark:bg-gray-600" />
      </div>

      {/* User Info */}
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-24 bg-gray-200 dark:bg-gray-500" /> {/* Name */}
        <Skeleton className="h-3 w-20 bg-gray-200 dark:bg-gray-500" /> {/* Service */}
        <Skeleton className="h-3 w-32 bg-gray-200 dark:bg-gray-500" /> {/* Date & Time */}
      </div>

      {/* Status Badge */}
      <div className="flex items-start">
        <Skeleton className="mt-2 h-5 w-16 rounded-full bg-gray-300 dark:bg-gray-600" />
      </div>
    </div>
  );
};
