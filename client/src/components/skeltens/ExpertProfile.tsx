import { Skeleton } from "../ui/skelton";

export default function ExpertDetailsSkeleton() {
  return (
    <div className="min-h-screen pb-12 px-2 pt-28 bg-gradient-to-tr from-primary/10 to-primary/30">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left column */}
        <div className="lg:col-span-2 rounded-lg shadow-sm overflow-hidden">
          {/* Banner */}
          <Skeleton className="h-40 w-full rounded-lg bg-gray-400" />
          <div className="px-4 md:px-8 bg-white pt-12">
            <div className="flex justify-between">
              {/* Profile + info */}
              <div className="space-y-3 w-4/5">
                <Skeleton className="h-7 w-48 bg-gray-300" /> {/* Name */}
                <Skeleton className="h-5 w-32 bg-gray-300" /> {/* Profession */}
                <Skeleton className="h-4 w-40 bg-gray-300" /> {/* Location */}
              </div>
              {/* Buttons */}
              <div className="flex flex-col items-end space-y-3 w-2/5">
                <Skeleton className="h-9 w-32 rounded-md bg-gray-300" />
                <Skeleton className="h-9 w-32 rounded-md bg-gray-300" />
              </div>
            </div>

            {/* Skills */}
            <div className="mt-6">
              <Skeleton className="h-5 w-40 mb-3 bg-gray-300" />
              <div className="flex gap-2 flex-wrap">
                {[...Array(3)].map((_, i) => (
                  <Skeleton key={i} className="h-6 w-20 rounded-sm bg-gray-300" />
                ))}
              </div>
            </div>

            {/* Languages */}
            <div className="mt-6">
              <Skeleton className="h-5 w-40 mb-3 bg-gray-300" />
              <div className="flex gap-2 flex-wrap">
                {[...Array(2)].map((_, i) => (
                  <Skeleton key={i} className="h-6 w-16 rounded-sm bg-gray-300" />
                ))}
              </div>
            </div>

            {/* About */}
            <div className="mt-6 space-y-3">
              <Skeleton className="h-6 w-32 bg-gray-300" />
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className="h-4 w-full bg-gray-300" />
              ))}
            </div>
          </div>
        </div>

        {/* Right column (sidebar cards) */}
        <div className="space-y-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white rounded-lg shadow-sm p-6 space-y-4">
              <Skeleton className="h-5 w-32 bg-gray-400" />
              <div className="space-y-3">
                {[...Array(3)].map((_, j) => (
                  <div key={j} className="flex items-center gap-3">
                    <Skeleton className="h-8 w-8 rounded-full bg-gray-300" />
                    <Skeleton className="h-4 w-24 bg-gray-300" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
