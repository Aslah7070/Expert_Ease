import { formatDateToIST } from "../../../lib/utils/formatDate.util";
import { toTitleCase } from "../../../lib/utils/to-camelCase";
import type { IExpert } from "../../../types/types";
import { AnimatedModalDemo } from "../../re_usables/animatedModal";
import EditProfile from "../EditProfile";

const activeUser: IExpert = {
  _id: "u123",
  firstName: "Aslah",
  lastName: "K",
  profileImage: "https://yourcdn.com/users/u123/profile.jpg",
  bannerImage: "https://yourcdn.com/users/u123/banner.jpg",
  phone: "8138825296",
  profession: "Full Stack Developer",
  location: "Kochi, Kerala, India",
  experience: "2.5", 
  about:
    "I am a passionate developer with 3+ years experience building web apps.",
  skills: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
  languages: ["English", "Malayalam", "Hindi"],
  termsVersion: "1.0.0",
  privacyVersion: "1.0.0",
  userId: {
    _id: "u123",
    name: "Aslah K",
    email: "aslah@example.com",
    phone: "8138825296",
    role: "CLIENT",
    avatarUrl: "https://yourcdn.com/users/u123/avatar.jpg",
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }, 
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

type ExpertProfileProps = {
  activeExpert: IExpert;
};
export const ExpertProfilePage = ({ activeExpert }: ExpertProfileProps) => {
  const handleSubmit = () => {};

  const onCancel = () => {};
  return (
    <div className="col-span-4 bg-white  rounded-2xl p-6 md:fixed  md:w-[370px]   ">
      <div className="flex flex-col items-center text-center">
        <div className="md:h-38 w-full relative">
          <div className="h-32 md:h-32 w-full shadow-2xl rounded-lg bg-gradient-to-tr from-[#aeb2bb] via-[#6e8a9b] to-[#d6d8dd]">
            {activeExpert.bannerImage && (
              <img
                src={activeExpert.bannerImage}
                className="absolute inset-0 h-36 w-full object-cover rounded-lg"
                alt=""
              />
            )}

            <div className="absolute top-6/12 left-1/2 transform -translate-x-1/2 w-24">
              <img
                src={
                  activeExpert.profileImage ||
                  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face"
                }
                alt="Profile Preview"
                className="h-24 w-24 rounded-full border-4 border-white shadow-lg object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-14 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-1">
            {toTitleCase(activeExpert.firstName)}
          </h2>
          <p className="text-gray-500 mb-2">
            {toTitleCase(activeExpert.profession)}
          </p>
          <p className="text-sm text-gray-600 mb-2">
            {activeExpert.userId.email}
          </p>
          <p className="text-xs text-gray-500">Joined on</p>
          <p className="text-sm font-medium text-gray-900">
            {formatDateToIST(activeExpert.createdAt)}
          </p>
        </div>

        <div className="w-full text-left mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">About</h3>
          <p className="text-sm text-gray-600">{activeExpert.about}</p>
        </div>

        <div className="w-full text-left mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Location</h3>
          <p className="text-sm text-gray-600">
            {toTitleCase(activeExpert.location)}
          </p>
        </div>
        <div className="w-full text-left mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Skills</h3>
          <div className="flex flex-wrap gap-2">
            {activeExpert?.skills.map((skill, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-indigo-100 text-indigo-700 text-sm rounded-full shadow-sm"
              >
                {toTitleCase(skill)}
              </span>
            ))}
          </div>
        </div>

        <div className="w-full text-left mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Languages
          </h3>
          <div className="flex flex-wrap gap-2">
            {activeExpert.languages.map((lang, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full shadow-sm"
              >
                {toTitleCase(lang)}
              </span>
            ))}
          </div>
        </div>

        {/* Edit Button */}
        <div className="w-full flex justify-center">
          <AnimatedModalDemo
            title="EditProfile"
            btn1="Cancel"
            btn2="Confirm"
            onSubmit={handleSubmit}
            onCancel={onCancel}
          >
            <EditProfile activeUser={activeUser} />
          </AnimatedModalDemo>
        </div>
      </div>
    </div>
  );
};
