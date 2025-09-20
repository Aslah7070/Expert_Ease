import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { CloudUpload } from "lucide-react";
import type { IExpert } from "../../types/types";

type EditProfileProps={
  activeUser:IExpert
}

const EditProfile = ({ activeUser }:EditProfileProps) => {
  const [profilePreview, setProfilePreview] = useState(
    activeUser?.profileImage || null
  );
  const [bannerPreview, setBannerPreview] = useState(
    activeUser?.bannerImage || null
  );
  const formik = useFormik<Partial<IExpert>>({
    initialValues: {
      firstName: activeUser?.firstName || "",
      lastName: activeUser?.lastName || "",
      phone: activeUser?.phone || "",
      experience: activeUser?.experience || "0",
      location: activeUser?.location || "",
      profession: activeUser?.profession || "",
      about: activeUser?.about || "",
      skills: activeUser?.skills || [],
      languages: activeUser?.languages || [],
      profileImage: "",
      bannerImage: "",
    },
    validationSchema: Yup.object({
      firstName: Yup.string().required("First name is required"),
      phone: Yup.string().matches(/^[0-9]{10}$/, "Phone must be 10 digits"),
      experience: Yup.number().min(0, "Experience must be positive"),
      profession: Yup.string().required("Profession is required"),
    }),
    onSubmit: async (values:Partial<IExpert>) => {
      try {
        const formData = new FormData();
 Object.keys(values).forEach((key) => {
  const typedKey = key as keyof IExpert;
  const value = values[typedKey];

  if (value !== undefined && value !== null) {
    formData.append(typedKey, String(value));
  }
});

        // await updateProfileApi(formData);
        alert("Profile updated successfully!");
      } catch (error) {
        console.error(error);
        alert("Failed to update profile.");
      }
    },
  });
const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (file) {
    setProfilePreview(URL.createObjectURL(file));
    formik.setFieldValue("profileFile", file);
  }
};

const handleBannerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (file) {
    setBannerPreview(URL.createObjectURL(file));
    formik.setFieldValue("bannerFile", file);
  }
};


  return (
    <div className=" relative bg-gray-black text-white  ">
      <span>Edit Your Profile</span>
      <div className="  w-full relative text-white mb-22 mt-3">
        <div className="h-32  w-full text-[#895489] shadow-2xl rounded-lg bg-gradient-to-tr from-[#01091a] via-[#6e8a9b] to-[#041535]">
          {bannerPreview && (
            <img
              src={bannerPreview}
              alt=""
              className="absolute inset-0 h-32 w-full object-cover rounded-lg"
            />
          )}
          <div className="flex justify-end px-4 pt-2 text-white relative z-10">
            <label className="flex cursor-pointer bg-red-500 flex-col items-center justify-center rounded-full w-10 h-10 shadow-2xl border-gray-600 bg-gradient-to-tr from-[#86a8e7] via-[#6e8a9b] to-[#86a8e7] hover:border-[#041a05]">
              <CloudUpload />
              <input
                onChange={handleBannerChange}
                type="file"
                className="hidden"
              />
            </label>
          </div>

          <div className="absolute left-5 top-5/12">
            <label
              className={`flex h-32 w-32 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed ${
                formik.touched.profileImage && formik.errors.profileImage
                  ? "border-red-300"
                  : "border-gray-600"
              } bg-gradient-to-tr from-[#01091a] via-[#6e8a9b] to-[#041535] hover:border-[#041a05]`}
            >
              {profilePreview ? (
                <img
                  src={profilePreview}
                  alt=""
                  className=" w-full object-cover"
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
            {formik.touched.profileImage && formik.errors.profileImage && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.profileImage}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className=" w-full">
        <form onSubmit={formik.handleSubmit}>
          {/* Personal Info */}
          <div className="mt-8 rounded-lg w-full text-white border-2 border-gray-800 bg-black p-6">
            <h2 className="mb-6 text-lg font-semibold text-">
              Personal Information
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* First Name */}
              <div>
                <label className="mb-2 block text-sm text- font-medium">
                  First Name
                </label>
                <input
                  id="firstName"
                  name="firstName"
                  value={formik.values.firstName}
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  type="text"
                  placeholder="Enter first name"
                  className="w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 text-sm text- focus:border-purple-600 focus:ring focus:ring-purple-600/20"
                />
                {formik.touched.firstName && formik.errors.firstName && (
                  <p className="text-red-500 text-sm mt-1">
                    {formik.errors.firstName}
                  </p>
                )}
              </div>

              {/* Last Name */}
              <div>
                <label className="mb-2 block text-sm text-white font-medium">
                  Last Name
                </label>
                <input
                  id="lastName"
                  name="lastName"
                  value={formik.values.lastName}
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  type="text"
                  placeholder="Enter last name"
                  className="w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 text-sm text-white focus:border-purple-600 focus:ring focus:ring-purple-600/20"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="mb-2 block text-sm text-white font-medium">
                  Phone Number
                </label>
                <input
                  id="phone"
                  name="phone"
                  value={formik.values.phone}
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  type="text"
                  className="w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 text-sm text-white focus:border-purple-600 focus:ring focus:ring-purple-600/20"
                />
                {formik.touched.phone && formik.errors.phone && (
                  <p className="text-red-500 text-sm mt-1">
                    {formik.errors.phone}
                  </p>
                )}
              </div>

              {/* Experience */}
              <div>
                <label className="mb-2 block text-sm text-white font-medium">
                  Experience (Decimal)
                </label>
                <input
                  id="experience"
                  name="experience"
                  value={formik.values.experience}
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  type="number"
                  className="w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 text-sm text-white focus:border-purple-600 focus:ring focus:ring-purple-600/20"
                />
                {formik.touched.experience && formik.errors.experience && (
                  <p className="text-red-500 text-sm mt-1">
                    {formik.errors.experience}
                  </p>
                )}
              </div>

              {/* Location */}
              <div>
                <label className="mb-2 block text-sm text-white font-medium">
                  Location (Optional)
                </label>
                <input
                  id="location"
                  name="location"
                  value={formik.values.location}
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  type="text"
                  className="w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 text-sm text-white focus:border-purple-600 focus:ring focus:ring-purple-600/20"
                />
              </div>

              {/* Profession */}
              <div>
                <label className="mb-2 block text-sm text-white font-medium">
                  Profession
                </label>
                <input
                  id="profession"
                  name="profession"
                  value={formik.values.profession}
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  type="text"
                  placeholder="Enter profession"
                  className="w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 text-sm text-white focus:border-purple-600 focus:ring focus:ring-purple-600/20"
                />
                {formik.touched.profession && formik.errors.profession && (
                  <p className="text-red-500 text-sm mt-1">
                    {/* {formik.errors.profession} */}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* About */}
          <div className="mt-6 rounded-lg border-2 border-gray-800 bg-black p-6">
            <h2 className="mb-4 text-lg font-semibold text-white">About</h2>
            <textarea
              id="about"
              name="about"
              value={formik.values.about}
              onBlur={formik.handleBlur}
              onChange={formik.handleChange}
              rows={4}
              placeholder="Write about yourself..."
              className="w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 text-sm text-white focus:border-purple-600 focus:ring focus:ring-purple-600/20"
            />
            {formik.touched.about && formik.errors.about && (
              <p className="text-red-500 text-sm mt-1">
                {/* {formik.errors.about} */}
              </p>
            )}
          </div>

          {/* <div className="flex justify-center md:justify-end gap-4 mt-6 py-6">
            <button
              type="button"
              className="px-6 py-2 rounded-lg border border-red-900 text-red-800 hover:bg-red-800 hover:text-white transition"
            >
              Discard and Cancel
            </button>
            <button
              type="submit"
              disabled={!termsAccepted || !privacyAccepted}
              className={`px-6 py-2 rounded-lg border border-[#062603] bg-green-800 hover:bg-[#062603] text-white transition ${
                !termsAccepted || !privacyAccepted
                  ? "opacity-50 cursor-not-allowed"
                  : ""
              }`}
            >
              Save and Verify
            </button>
          </div> */}
        </form>
      </div>
    </div>
  );
};

export default EditProfile;
