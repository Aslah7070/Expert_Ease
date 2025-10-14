import {
  MessageCircle,
  Globe,
  Facebook,
  Instagram,
  MapPin,
  BookKey,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { IExpert } from "../../types/types";
import { toTitleCase } from "../../lib/utils/to-camelCase";
import { TruncatedText } from "../re_usables/truncated";
import { DrawerDemo } from "../re_usables/Togglebox";
import BookingDrower from "../user/Booking";
import ExpertDetailsSkeleton from "../skeltens/ExpertProfile";
import { UserController } from "../../controllers/user/user.controller";


export default function ExpertDetails() {
  const [expert, setExpert] = useState<IExpert | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const { id } = useParams();


   useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);
  useEffect(() => {

    if (!id) return;
    const fetchExpert = async () => {
    try {
        setLoading(true)
      const expert = await UserController.findExpertById(id);
      setExpert(expert);
    } catch (error) {
      console.log(error)
    }finally{
        setLoading(false)

    }
    };
    fetchExpert();
  }, [id]);
  console.log("EX", expert);
  console.log(expert?.profileImage);
 if (loading||!expert) {
 return <ExpertDetailsSkeleton/>
}

  const text = `Hi, my name is Adrian Brewer,

I'm the Co-founder and Head of Design at BB agency. Designer at heart.

Head of Design might be an overstatement, but with many 20 people agencies I need to wear many different hats. I manage creative teams and set up processes that allow our collaborators and clients to achieve growth, scalability, and progress.

My design journey started in 2015, sitting across my brother in our home office on the island of Krk, Croatia. We designed our way across 99designs and later on to the Dribbble Top 20 teams in the world.`;

  return (
    <div className="min-h-screen pb-12 px-2  pt-28 bg-gradient-to-tr from-primary/10 to-primary/30">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2  rounded-lg shadow-sm overflow-hidden">
          <div className=" md:h-40 w-full relative ">
            <div className=" h-32 md:h-40 w-full  text-[#895489] shadow-2xl  rounded-lg bg-gradient-to-tr from-[#86a8e7] via-[#6e8a9b] to-[#86a8e7]">
              {expert?.bannerImage && (
                <img
                  src={expert.bannerImage}
                  className="absolute inset-0 h-40 w-full object-cover rounded-lg"
                />
              )}

              <div className="absolute left-5 w-24  top-8/12 ">
                <img
                  src={expert?.profileImage}
                  alt="Profile Preview"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className=" px:4 md:px-8  bg-white pt-12 h-full ">
            <div className="flex items-start justify-between  px-2">
              <div className="bg-red- w-4/5">
                <h1 className="text-3xl font-bold text-gray-900 mt-6 mb-1">
                  {expert&&toTitleCase(expert.firstName)} {expert&&toTitleCase(expert.lastName)}
                </h1>
                <p className="text-gray-600 mb-1">
                  {expert&&toTitleCase(expert.profession)}
                </p>
                <p className="text-gray-500 text-sm  flex items-center">
                  <MapPin className="text-black me-1" size={12} />{" "}
                  {expert&&toTitleCase(expert.location)}
                </p>

                <div className="mt-2">
                  <p className="font-bold mb-3">Skills & Expertise</p>
                  {expert?.skills.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 text-sm bg-gradient-to-tr from-primary/10 to-primary/30 text-black rounded-sm"
                    >
                      {toTitleCase(item)}
                    </span>
                  ))}
                  <hr className="mt-6" />
                </div>

                <div className="mt-2">
                  <p className="font-bold mb-3">Languages & Fluency</p>
                  {expert?.languages.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 text-sm bg-gradient-to-tr from-primary/10 to-primary/30 text-black rounded-sm"
                    >
                      {toTitleCase(item)}
                    </span>
                  ))}
                  <hr className="mt-6" />
                </div>
              </div>
              <div className="w-2/5 space-y-2  flex flex-col items-end ">
                <button className="bg-primary  text-white w-32  px-1 py-2 rounded-md flex items-center gap-2 text-sm font-medium">
                  <MessageCircle size={16} />
                  Send Message
                </button>

                <DrawerDemo
                  open={isDrawerOpen}
  onOpenChange={setIsDrawerOpen}
                  label={
                    <button className="bg-black text-white w-32 px-1 py-2 rounded-md flex items-center gap-2 text-sm font-medium">
                      <BookKey size={16} />
                      Book Session
                    </button>
                  }
                >
                  <BookingDrower id={expert?.userId as unknown as string} expertName={expert.firstName} expertProfession={expert.profession} expertPrice={expert.payment}    onClose={() => setIsDrawerOpen(false)}/>

                </DrawerDemo>
              </div>
            </div>

            <div className="px-4 mt-3">
              <h2 className="text-xl font-bold text-gray-900 mb-4">About Me</h2>
              <div className="text-gray-700 leading-relaxed space-y-4">
                <TruncatedText text={text} />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Location
            </h3>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                <Globe size={16} className="text-gray-600" />
              </div>
              <span className="text-gray-700">Kolklo Network</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Connect
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                  <Globe size={16} className="text-gray-600" />
                </div>
                <span className="text-gray-700">about.me/adrianm</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <Facebook size={16} className="text-white" />
                </div>
                <span className="text-gray-700">Facebook</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center">
                  <Instagram size={16} className="text-white" />
                </div>
                <span className="text-gray-700">Instagram</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Similar profiles
            </h3>
            <div className="space-y-4">
              {[
                {
                  name: "Vicente Reyes",
                  role: "Industry",
                  color: "bg-blue-500",
                },
                {
                  name: "Marc Brooks",
                  role: "Industry",
                  color: "bg-green-500",
                },
                {
                  name: "Ronald Bailey",
                  role: "Industry",
                  color: "bg-red-500",
                },
                {
                  name: "Fannie Waters",
                  role: "Industry",
                  color: "bg-gray-600",
                },
              ].map((person, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 ${person.color} rounded-full flex items-center justify-center text-white font-semibold text-sm`}
                  >
                    {person.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">
                      {person.name}
                    </p>
                    <p className="text-gray-500 text-xs">{person.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
