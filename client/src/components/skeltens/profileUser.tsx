import { Skeleton } from "../ui/skelton";

export default function UserProfileSkeleton() {
  return (
    <div className="pt-26 bg-gradient-to-tr from-primary/10 to-primary/30 pb-12">
      <div className="w-full max-w-4xl mx-auto bg-[#f4f8f8] pb-12 rounded-2xl overflow-hidden relative">
      
        <div className="h-68 flex pt-2 justify-start space-x-4 px-4">
         
          <Skeleton className="h-68 w-68 rounded-lg bg-gray-700" />

          
          <div className="mb-6 mt-5 space-y-3">
            <Skeleton className="h-6 w-40 rounded bg-gray-700" />
            <Skeleton className="h-4 w-56 rounded bg-gray-700" /> 
            <Skeleton className="h-4 w-40 rounded bg-gray-700" /> 
            <Skeleton className="h-4 w-48 rounded bg-gray-700" /> 
          </div>
        </div>

   
        <div className="px-6 -mt-8 relative">
          <div className="space-y-6 pt-12">
           
            <div>
              <Skeleton className="h-4 w-16 mb-3 rounded bg-gray-700" /> 
              <Skeleton className="h-10 w-full rounded-lg bg-gray-700" />
            </div>

       
            <div>
              <Skeleton className="h-4 w-20 mb-3 rounded bg-gray-700" />
              <Skeleton className="h-10 w-full rounded-lg bg-gray-700" />
            </div>

           
            <div>
              <Skeleton className="h-4 w-28 mb-3 rounded bg-gray-700" />
              <div className="flex">
                <Skeleton className="h-10 w-16 rounded-l-lg bg-gray-700" /> 
                <Skeleton className="h-10 flex-1 rounded-r-lg bg-gray-700" />
              </div>
            </div>
          </div>

       
          <div className="flex gap-3 mt-8 mb-6">
            <Skeleton className="h-10 w-24 rounded-lg bg-gray-700" /> 
            <Skeleton className="h-10 w-32 rounded-lg bg-gray-700" /> 
          </div>
        </div>
      </div>
    </div>
  );
}
