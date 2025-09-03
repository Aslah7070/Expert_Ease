import { useParams } from "react-router-dom";
import { ExpertController } from "../../controllers/expert/expert.controller";
import { useEffect, useState } from "react";
import { toTitleCase } from "../../lib/utils/to-camelCase";
import { MapPin, Share2 } from "lucide-react";
import type { IExpertSignUp } from "../../types/types";
export interface IExpert extends Omit<IExpertSignUp, "profileFile" | "bannerFile"> {
  _id: string;
  email: string;
  profileImage: string;
  bannerImage: string;
  isVerified: boolean;
  agreedAt: string;   // ISO Date string
  createdAt: string;  // ISO Date string
  updatedAt: string;  // ISO Date string
  __v: number;
}
const ExpertDetails = () => {
const [expert,setExpert]=useState<IExpert|null>(null)

  const { id } = useParams();
  useEffect(() => {
    if (!id) return;
    const fetchExpert = async () => {
      const expert = await ExpertController.findExpert(id);
      setExpert(expert)
    };
    fetchExpert();
  }, [id]); 
console.log("EX",expert)
console.log(expert?.profileImage)
if(!expert){
    return null
}
  return (
    <div className="pt-28 px-12 ">
           {/* <div className="relative h-48 md:h-52 w-full rounded-lg shadow-lg overflow-hidden">
        {expert.bannerImage ? (
          <img
            src={expert.bannerImage}
            alt="Banner"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-tr from-[#86a8e7] via-[#6e8a9b] to-[#86a8e7]" />
        )}

      
        <div className="absolute -bottom-16 left-8">
          <img
            src={expert.profileImage}
            alt="Profile"
            className="h-32 w-32 rounded-full border-4 border-white shadow-lg object-cover"
          />
        </div>
      </div> */}
      {/* <div className=" h-52 md:h-60 w-full relative ">
        <div className=" h-32 md:h-40 w-full  text-[#895489] shadow-2xl  rounded-lg bg-gradient-to-tr from-[#86a8e7] via-[#6e8a9b] to-[#86a8e7]">
    
            <img
              src={""}
              alt=" "
              className="absolute inset-0 h-40 w-full object-cover rounded-lg"
            />
    

          <div className="absolute left-5  top-5/12 ">
            <label
              className={`flex h-32 w-32 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-[#041a05]   bg-gradient-to-tr from-[#86a8e7] via-[#6e8a9b] to-[#86a8e7] hover:border-[#041a05]`}
            >
              <img
                  src={expert?.profileImage}
                  alt="Profile Preview"
                  className="h-full w-full object-cover"
                />
  
            </label>
          </div>

          <div className=" absolute left-5  top-8/12  ml-36 text-black bg-amber-40">
          <span className="text-md font-semibold ">{ toTitleCase(expert?.firstName)+" "+ toTitleCase(expert?.lastName) }</span>

          </div>
        </div>
      </div> */}

      <div className="bg-red-0 flex pt-5">
        <div className="w-3/12">
   <div className="relative h-48 md:h-82 w-full rounded-lg shadow-lg overflow-hidden">
        {/* {expert.bannerImage ? (
          <img
            src={expert.bannerImage}
            alt="Banner"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-tr from-[#86a8e7] via-[#6e8a9b] to-[#86a8e7]" />
        )} */}

  
        <div className="absolute ">
          <img
            src={expert.profileImage}
            alt="Profile"
            className="h-full w-full   shadow-lg object-cover"
          />
        </div>
      </div>
        </div>
        <div className="w-10/12">
        
<div className="flex justify-start items-center">
     <h1 className="text-2xl font-semibold">{ toTitleCase(expert?.firstName)+" "+ toTitleCase(expert?.lastName) }</h1><Share2 className="w-4  ms-3" />
</div>
<div className="space-y-2">
    <p className="px-2 font-medium">{ toTitleCase(expert.profession)}</p>
   <div className="flex items-center">
     <MapPin className="w-4  me-1" /><p>{ toTitleCase(expert.location)} </p><span></span>
   </div>
   <div >
    <span className="border rounded-md px-2 py-1" >{expert.experience}+ Experience</span>
   </div>

</div>

<div className="py-5">
    <p className="font-bold mb-3">Skills & Expertise</p>
    {
        expert.skills.map((item)=>(
            <span className="border rounded-md px-2 py-1">{toTitleCase(item)}</span>
        ))
    }
</div>
        </div>
      </div>
<hr />
     <div className="bg-red-0 flex">
        <div className="w-2/12">

        </div>
        <div className="w-10/12">
        
<div className="flex justify-start items-center">
 <div>
        <span className="text-xl font-bold">About</span>
     <p className="px-8 mt-3">{toTitleCase(expert.about)}adfkladfka kjladsald adklsknldfnaldnfaldknald adkfaldkfnadnfad faldkfjadkfmads aodfadfa aopdfadfa oadpofnadfa poadfadsf apdofjadfa adopfjadf adoifadfn aodfa </p>
 </div>
</div>
<hr className="mt-5" />
<div className="py-5">
    <p className="font-bold mb-6 text-xl ">Languages</p>
     {
        expert.languages.map((item)=>(
            <span className="border rounded-md px-2 py-1">{toTitleCase(item)}</span>
        ))
    }
</div>
<hr className="mt-5" />



        </div>
      </div>
    </div>
  );
};

export default ExpertDetails;

// import { useParams } from "react-router-dom";
// import { ExpertController } from "../../controllers/expert/expert.controller";
// import { useEffect, useState } from "react";
// import { toTitleCase } from "../../lib/utils/to-camelCase";
// import { MapPin, Share2 } from "lucide-react";
// import type { IExpertSignUp } from "../../types/types";

// export interface IExpert extends Omit<IExpertSignUp, "profileFile" | "bannerFile"> {
//   _id: string;
//   email: string;
//   profileImage: string;
//   bannerImage: string;
//   isVerified: boolean;
//   agreedAt: string;   // ISO Date string
//   createdAt: string;  // ISO Date string
//   updatedAt: string;  // ISO Date string
//   __v: number;
// }

// const ExpertDetails = () => {
//   const [expert, setExpert] = useState<IExpert | null>(null);
//   const { id } = useParams();

//   useEffect(() => {
//     if (!id) return;
//     const fetchExpert = async () => {
//       const data = await ExpertController.findExpert(id);
//       setExpert(data);
//     };
//     fetchExpert();
//   }, [id]);

//   if (!expert) return null;

//   return (
//     <div className="pt-28 px-4 md:px-12 bg-gray-50 min-h-screen">
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//         {/* Left Sidebar */}
//         <div className="bg-white shadow-md rounded-xl p-6">
//           <div className="flex flex-col items-center">
//             {/* Profile Image */}
//             <img
//               src={expert.profileImage}
//               alt="Profile"
//               className="h-32 w-32 rounded-full border-4 border-white shadow-md object-cover"
//             />
//             <h1 className="mt-4 text-xl font-bold text-gray-900">
//               {toTitleCase(expert.firstName) + " " + toTitleCase(expert.lastName)}
//             </h1>
//             <p className="text-gray-600">{toTitleCase(expert.profession)}</p>

//             <div className="flex items-center text-gray-500 mt-2">
//               <MapPin className="w-4 mr-1" />
//               <p>{toTitleCase(expert.location)}</p>
//             </div>

//             <span className="mt-3 bg-indigo-50 text-indigo-700 px-3 py-1 text-sm rounded-full">
//               {expert.experience}+ Years Experience
//             </span>
//           </div>

//           {/* Contact & Share */}
//           <div className="mt-6 flex justify-center gap-3">
//             <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
//               Book Slot
//             </button>
//             <button className="p-2 border rounded-lg hover:bg-gray-100">
//               <Share2 className="w-5 text-gray-600" />
//             </button>
//           </div>
//         </div>

//         {/* Right Content */}
//         <div className="md:col-span-2 space-y-8">
//           {/* About Section */}
//           <div className="bg-white shadow-md rounded-xl p-6">
//             <h2 className="text-xl font-bold mb-4">About</h2>
//             <p className="text-gray-700 leading-relaxed">{expert.about}</p>
//           </div>

//           {/* Skills Section */}
//           <div className="bg-white shadow-md rounded-xl p-6">
//             <h2 className="text-xl font-bold mb-4">Skills & Expertise</h2>
//             <div className="flex flex-wrap gap-2">
//               {expert.skills.map((item, idx) => (
//                 <span
//                   key={idx}
//                   className="px-3 py-1 text-sm bg-blue-100 text-blue-800 rounded-full"
//                 >
//                   {toTitleCase(item)}
//                 </span>
//               ))}
//             </div>
//           </div>

//           {/* Languages Section */}
//           <div className="bg-white shadow-md rounded-xl p-6">
//             <h2 className="text-xl font-bold mb-4">Languages</h2>
//             <div className="flex flex-wrap gap-2">
//               {expert.languages.map((item, idx) => (
//                 <span
//                   key={idx}
//                   className="px-3 py-1 text-sm bg-green-100 text-green-800 rounded-full"
//                 >
//                   {toTitleCase(item)}
//                 </span>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ExpertDetails;
