
import { cn } from "../../lib/utils/cn.utils";
import { AnimatePresence, motion } from "motion/react";

import { useState } from "react";
import { toTitleCase } from "../../lib/utils/to-camelCase";
import { CircleArrowDown } from "lucide-react";
import { Link } from "react-router-dom";
import { HoverEffectSkeleton } from "../skeltens/ExpertList";

export const HoverEffect = ({
  items,
  className,
}: {
  items: {
    name: string;
    experience: number;
    link: string;
    image: string;
    role: string;
    id: string;
  }[];
  className?: string;
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [loading]=useState(false)
  if(loading) return (
    <div>
      <HoverEffectSkeleton/>
      <HoverEffectSkeleton/>
    </div>
  )
  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-2 h-full  lg:grid-cols-4  py-10",
        className
      )}
    >
      {items.map((item, idx) => (
        <Link
          to={`/user/expert/${item.id}`}
          key={item?.id}
          className="relative group  block p-2 h-full w-full"
          onMouseEnter={() => setHoveredIndex(idx)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <AnimatePresence>
            {hoveredIndex === idx && (
              <motion.span
                className="absolute inset-0 h-full w-full bg-neutral-200 dark:bg-slate-800/[0.8] block  rounded-3xl"
                layoutId="hoverBackground"
                initial={{ opacity: 0 }}
                animate={{
                  opacity: 1,
                  transition: { duration: 0.15 },
                }}
                exit={{
                  opacity: 0,
                  transition: { duration: 0.15, delay: 0.2 },
                }}
              />
            )}
          </AnimatePresence>
          <Card className="p-4 rounded-2xl shadow-md bg-gray-900 text-white flex flex-col gap-4">
            <CardImage
              src={item.image}
              alt={item.name}
              className="w-full h-62 object-cover rounded-xl "
            />
            <div className="flex flex-col justify-between ">
              <div className="flex justify-start items-center">
                <div>
                  <CardTitle className="text-lg font-semibold">
                    {toTitleCase(item.name)}
                  </CardTitle>
                  <CardName className="text-sm text-gray-400">
                    {toTitleCase(item.role)}
                  </CardName>
                </div>
              </div>

              <div className="flex justify-between items-center rounded-2xl bg-gray-700 mt-2 p-1 px-2 ">
                <div className="text-center  ">
                  <p className="text-xs text-gray-300">Experience</p>
                  <CardDescription className="text-xm font-light">
                   
                      {item.experience}{"+"}

                      <span className="ms-1"> year </span>
               
                  </CardDescription>
                </div>
                <div className=" p-1">
                  <CircleArrowDown />
                </div>
              </div>
            </div>
          </Card>
        </Link>
      ))}
    </div>
  );
};

export const Card = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "rounded-2xl h-[400px] text-start w-full p-4 overflow-hidden bg-black border border-transparent dark:border-white/[0.2] group-hover:border-slate-700 relative z-20",
        className
      )}
    >
      <div className="relative z-50">
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
};

export const CardName = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <h4 className={cn("text-zinc-100 font-bold tracking-wide ", className)}>
      {children}
    </h4>
  );
};
export const CardTitle = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <h4 className={cn("text-zinc-100 font-bold tracking-wide ", className)}>
      {children}
    </h4>
  );
};

export const CardImage = ({
  className,
  src,
  alt,
}: {
  className?: string;
  src: string;
  alt: string;
}) => {
  return (
    <div className="w-full h-60 overflow-hidden rounded-xl">
      <img
        src={src}
        alt={alt}
        className={cn("w-full h-full object-cover", className)}
      />
    </div>
  );
};
export const CardDescription = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <p
      className={cn(
        " text-zinc-400 tracking-wide leading-relaxed text-sm",
        className
      )}
    >
      {children}
    </p>
  );
};
