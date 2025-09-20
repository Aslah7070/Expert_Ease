import { Skeleton } from "../../ui/skelton";

export function FilterButtonsSkeleton({ count = 4 }) {
  return (
    <div className="flex flex-wrap gap-2 mb-5">
      {Array.from({ length: count }).map((_, index) => (
        <Skeleton
          key={index}
          className="h-8 w-20 rounded-md bg-gray-200 dark:bg-gray-700"
        />
      ))}
    </div>
  );
}