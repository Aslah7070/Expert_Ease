import { Skeleton } from "../../ui/skelton"

export function ProfileColSkeleton() {
  return (
    <div className="col-span-4 bg-white rounded-2xl p-6 md:fixed md:w-[370px]">
      <div className="flex flex-col items-center text-center">
        {/* Banner */}
        <div className="md:h-38 w-full relative">
          <Skeleton className="h-32 w-full rounded-lg bg-gray-200 dark:bg-gray-500" />

          {/* Profile Image */}
          <div className="absolute top-6/12 left-1/2 transform -translate-x-1/2 w-24">
            <Skeleton className="h-24 w-24 rounded-full border-4 border-white shadow-lg bg-gray-300 dark:bg-gray-600" />
          </div>
        </div>

        {/* Name, profession, email */}
        <div className="mt-14 mb-6 space-y-2">
          <Skeleton className="h-6 w-40 mx-auto bg-gray-200 dark:bg-gray-500" /> {/* Name */}
          <Skeleton className="h-4 w-28 mx-auto bg-gray-200 dark:bg-gray-500" /> {/* Profession */}
          <Skeleton className="h-4 w-48 mx-auto bg-gray-200 dark:bg-gray-500" /> {/* Email */}
          <Skeleton className="h-3 w-20 mx-auto bg-gray-200 dark:bg-gray-500" /> {/* Joined text */}
          <Skeleton className="h-4 w-28 mx-auto bg-gray-200 dark:bg-gray-500" /> {/* Joined Date */}
        </div>

        {/* About */}
        <div className="w-full text-left mb-6 space-y-2">
          <Skeleton className="h-5 w-24 bg-gray-200 dark:bg-gray-500" /> {/* About Title */}
          <Skeleton className="h-4 w-full bg-gray-200 dark:bg-gray-500" />
          <Skeleton className="h-4 w-5/6 bg-gray-200 dark:bg-gray-500" />
        </div>

        {/* Location */}
        <div className="w-full text-left mb-6 space-y-2">
          <Skeleton className="h-5 w-28 bg-gray-200 dark:bg-gray-500" /> {/* Location Title */}
          <Skeleton className="h-4 w-1/2 bg-gray-200 dark:bg-gray-500" />
        </div>

        {/* Skills */}
        <div className="w-full text-left mb-6 space-y-2">
          <Skeleton className="h-5 w-20 bg-gray-200 dark:bg-gray-500" /> {/* Skills Title */}
          <div className="flex flex-wrap gap-2">
            <Skeleton className="h-6 w-16 rounded-full bg-gray-300 dark:bg-gray-600" />
            <Skeleton className="h-6 w-20 rounded-full bg-gray-300 dark:bg-gray-600" />
            <Skeleton className="h-6 w-12 rounded-full bg-gray-300 dark:bg-gray-600" />
          </div>
        </div>

        {/* Languages */}
        <div className="w-full text-left mb-6 space-y-2">
          <Skeleton className="h-5 w-28 bg-gray-200 dark:bg-gray-500" /> {/* Languages Title */}
          <div className="flex flex-wrap gap-2">
            <Skeleton className="h-6 w-16 rounded-full bg-gray-300 dark:bg-gray-600" />
            <Skeleton className="h-6 w-20 rounded-full bg-gray-300 dark:bg-gray-600" />
          </div>
        </div>

        {/* Edit Button */}
        <div className="w-full flex justify-center">
          <Skeleton className="h-10 w-28 rounded-lg bg-gray-300 dark:bg-gray-600" />
        </div>
      </div>
    </div>
  )
}
