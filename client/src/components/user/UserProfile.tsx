import { useState } from "react";
import { FolderPen, Mail, Phone, UserStar } from "lucide-react";
import UserProfileSkeleton from "../skeltens/profileUser";

export default function UserProfile() {
  const [firstName, setFirstName] = useState("Sienna");
  const [country, setCountry] = useState("United States");
  const [phone, setPhone] = useState("8138825296");
  const [profilePreview] = useState("");
  const [loading] = useState(false);

  const handleImageChange = () => {};

  if (loading) {
    return <UserProfileSkeleton />;
  }

  return (
    <div className="pt-26  bg-gradient-to-tr from-primary/10 to-primary/30 pb-12  ">
      <div className="w-full max-w-4xl mx-auto  bg-[#f4f8f8] pb-12 text-black rounded-2xl overflow-hidden relative">
        <div className=" h-68 flex pt-2 justify-start space-x-4 px-4">
          <div className="">
            <label
              className={`flex h-68 w-68 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed    bg-gray-200 hover:border-[#041a05]`}
            >
              {profilePreview ? (
                <img
                  src={profilePreview}
                  alt="Profile Preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-center">
                  <span className="text-xs text-gray-400">Click to Upload</span>
                  <span className="text-xs text-gray-400">Profile image</span>
                </div>
              )}
              <input
                onChange={handleImageChange}
                type="file"
                className="hidden"
              />
            </label>
          </div>

          <div className="mb-6 mt-5 space-y-3 ">
            <div className="flex items-center gap-3 mb-4 ">
              <h1 className="text-xl font-semibold">Sienna Hewitt</h1>
            </div>
            <div className="flex items-center space-x-4 ">
              <Mail size={16} />
              <p className=" text-md text-black"> siennahewitt@gmail.com</p>
            </div>
            <div className="flex items-center space-x-4">
              <Phone size={16} />
              <p className=" text-md text-black">8138825296</p>
            </div>
            <div className="flex items-center space-x-4">
              <UserStar size={16} />
              <p className=" text-md text-black">RegisterDate 20.4.2025</p>
            </div>
          </div>
        </div>
        <div className="px-6 -mt-8 relative">
          <div className="space-y-6">
            <div className="pt-12">
              <label className="block text-black text-sm mb-3">Name</label>
              <div className="relative">
                <input
                  type="name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full bg-gray-200 border border-gray-700 rounded-lg px-3 py-2 pl-10 text-black focus:outline-none focus:border-blue-500"
                  placeholder="Email address"
                />
                <FolderPen
                  size={16}
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-black"
                />
              </div>
            </div>
            <div>
              <label className="block text-black text-sm mb-3">Country</label>
              <div className="relative">
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full bg-gray-200 border border-gray-700 rounded-lg px-3 py-2 pl-10 text-black focus:outline-none focus:border-blue-500 appearance-none cursor-pointer"
                >
                  <option value="United States">United States</option>
                  <option value="Canada">Canada</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="Australia">Australia</option>
                </select>
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <div className="w-4 h-3 bg-red-500 rounded-sm relative overflow-hidden">
                    <div className="absolute inset-0 bg-blue-600"></div>
                    <div className="absolute top-0 left-0 w-full h-1/3 bg-red-600"></div>
                    <div className="absolute bottom-0 left-0 w-full h-1/3 bg-red-600"></div>
                    <div className="absolute top-1/3 left-0 w-full h-1/3 bg-white"></div>
                  </div>
                </div>
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-black text-sm mb-3">
                Phone Number
              </label>
              <div className="flex">
                <div className="flex items-center px-3 py-2 bg-gray-200 border border-gray-700 border-r-0 rounded-l-lg">
                  <span className="text-black text-sm">+91</span>
                </div>
                <div className="relative flex-1">
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-gray-200 border border-gray-700 rounded-r-lg px-3 py-2 text-black focus:outline-none focus:border-blue-500"
                    placeholder="Enter phone number"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-3 mt-8 mb-6">
            <button className="px-6 py-2  text-gray-200 bg-red-700 hover:bg-red-800 hover:text-white rounded-lg transition-colors">
              Cancel
            </button>
            <button className="px-6 py-2 bg-white border  text-green-700 hover:text-white hover:bg-green-800 rounded-lg transition-colors font-medium">
              Save changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
