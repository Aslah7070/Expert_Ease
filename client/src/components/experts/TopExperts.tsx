import { HoverEffect } from "../ui/card-hover-effect";


import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { UserController } from "../../controllers/user/user.controller";
import { useState } from "react";


const TopExperts = () => {
  const [page] = useState(1);
  const limit = 6;
  const {
    data,

  } = useQuery({
    queryKey: ["allExpert", page, limit],
    queryFn: () => UserController.findAllExperts(page, limit),
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  const  experts=data?.data||[]


  return (
    <div className="bg-[#77a0ed] py-12">
      <div className="max-w-7xl mx-auto  px-8 text-center">
        <h1 className="text-3xl font-bold text-black text-left mb-6">
          Best-in-Class Professionals for You
        </h1>
        <HoverEffect items={experts} />
        <div className="text-start">
          <Link
            to="/user/experts"
            className="bg-primary hover:bg-primary/90 hover:scale-105 text-primary-foreground px-8 py-3 rounded-full font-medium transition-all duration-200 shadow-lg hover:shadow-xl inline-block"
          >
            Explore  Expert
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TopExperts;
