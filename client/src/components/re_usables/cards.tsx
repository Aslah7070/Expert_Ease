
import { useEffect, useRef } from "react";
import { cn } from "../../lib/utils/cn.utils";
import type { ICardFillers } from "./interfaces";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Card({name,role,bio,image,roleShort}:ICardFillers) {


const pageRef = useRef(null);
 useEffect(() => {
  const ctx = gsap.context(() => {
    
    gsap.from(pageRef.current, {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: pageRef.current,
        start: "top 80%",  
        toggleActions: "play none none reverse",
      }
    });

   
    gsap.from(".filler-card", {
      opacity: 0,
      y: 20,
      duration: 5.8,
      stagger: 2.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: pageRef.current,
        start: "top 75%",
        toggleActions: "play none none reverse",
      }
    });
  }, pageRef);

  return () => ctx.revert(); 
}, []);
  return (
    <div ref={pageRef} className="w-full sm:w-2/2 md:w-3/3 lg:w-full p-2 filler-card group/card">
      <div
        className={cn(
          " cursor-pointer overflow-hidden relative card h-96 rounded-md shadow-xl  max-w-sm mx-auto backgroundImage flex flex-col justify-between p-4",
          `  bg-cover `
        )}
             style={{ backgroundImage: `url("${image}")` }}
      >
        <div className="absolute w-full h-full top-0 left-0 transition duration-300 group-hover/card:bg-black opacity-60"></div>
        <div className="flex flex-row items-center space-x-4 z-10">
          <img
            height="100"
            width="100"
            alt="Avatar"
            src={image}
            className="h-10 w-10 rounded-full border-2 object-cover"
          />
          <div className="flex flex-col items-start">
            <p className="font-normal text-base text-gray-50 relative z-10">
             {name}
            </p>
            <p className="text-md text-white">{roleShort}</p>
          </div>
        </div>
        <div className="text content">
          <h1 className="font-bold text-xl md:text-2xl text-gray-50 relative z-10">
            {role}
          </h1>
          <p className="font-normal text-sm text-gray-50 relative z-10 my-4">
           {bio}
          </p>
        </div>
      </div>
    </div>
  );
}
