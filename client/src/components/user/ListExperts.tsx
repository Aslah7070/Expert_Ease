
import { ButtonToolbar } from "rsuite";
import { HoverEffect } from "../ui/card-hover-effect";
import FilterDropdown from "../re_usables/FilterDropDown";
import { PaginationDemo } from "../re_usables/PaginationUi";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { UserController } from "../../controllers/user/user.controller";

const ListExperts = () => {
 
  const [page] = useState(1);
  const professions = [
    "2x co-founder & cto and agency owner",
    "Amhs engineer",
    "Automotive technician",
    "Bim software developer",
    "Chief executive officer",
    "Devops engineer",
    "Automotive technician",
    "Bim software developer",
    "Chief executive officer",
    "Devops engineer",
    "Amhs engineer",
    "Automotive technician",
    "Bim software developer",
    "Chief executive officer",
    "Devops engineer",
    "Automotive technician",
    "Bim software developer",
    "Chief executive officer",
  ];
  const handleApply = (selected: string[]) => {
    console.log("Selected filters:", selected);
  };


    useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  const handleClear = () => {
    console.log("Filters cleared");
  };

   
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
    <div className="bg-[#77a0ed] py-12 pt-26">
      <div className="max-w-7xl mx-auto  px-8 text-center relative shadow-2xl bg-[#5e7fbd] rounded-2xl ">
        <div className="w-full flex justify-end pt-3">
          <ButtonToolbar className="z-21 flex justify-end ">
            <FilterDropdown
            
              title="Professions"
              options={professions}
              onApply={handleApply}
              onClear={handleClear}
            />
      
          </ButtonToolbar>

          <ButtonToolbar className=" z-21 ms-3   flex justify-end">
            <FilterDropdown
              title="Date"
              options={professions}
              onApply={handleApply}
              onClear={handleClear}
            />
      
          </ButtonToolbar>
        </div>
        <HoverEffect items={experts} />
        <PaginationDemo/>

      </div>
    </div>
  );
};

export default ListExperts;
