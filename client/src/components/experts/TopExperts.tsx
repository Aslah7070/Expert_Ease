import { HoverEffect } from "../ui/card-hover-effect";
import { projects } from "../../constants/fillers.constants";
import { CircleArrowDown } from "lucide-react";
import { useNavigate } from "react-router-dom";


const TopExperts = () => {
  
   const navigate=useNavigate()

 
  return (
    <div className="bg-[#77a0ed] py-12">
      <div className="max-w-7xl mx-auto  px-8 text-center">
        <h1 className="text-3xl font-bold text-black text-left mb-6">
          Best-in-Class Professionals for You
        </h1>
        <HoverEffect items={projects} />
        <div className="flex justify-center "><CircleArrowDown size={48} onClick={()=>navigate("/user/experts")} /></div>
      </div>
    </div>
  );
};

export default TopExperts;
