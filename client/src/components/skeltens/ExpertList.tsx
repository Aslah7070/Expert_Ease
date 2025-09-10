import { Skeleton } from "../ui/skelton"

export const HoverEffectSkeleton = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 py-10">
      {Array.from({ length: 4 }).map((_, idx) => (
        <div
          key={idx}
          className="rounded-2xl h-[420px] w-full p-4  overflow-hidden bg-gray-950 border border-transparent relative"
        >
          <div className="p-4 flex flex-col gap-4">
          
            <Skeleton className="w-full h-60 rounded-xl bg-gray-800" />

            <div className="flex flex-col gap-2">
              <Skeleton className="h-5 w-32 rounded bg-gray-800" /> 
              <Skeleton className="h-4 w-24 rounded bg-gray-800" /> 
            </div>

            
            <div className="flex justify-between items-center rounded-2xl bg-gray-900 mt-2 p-2 px-3">
              <div>
                <Skeleton className="h-3 w-16 mb-1 rounded bg-gray-800" /> 
                <Skeleton className="h-4 w-20 rounded bg-gray-800" /> 
              </div>
              <Skeleton className="h-6 w-6 rounded-full bg-gray-800" /> 
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
