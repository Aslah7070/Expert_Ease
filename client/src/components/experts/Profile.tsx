import { useFormik } from "formik";
import { Check, CloudUpload, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import OutsideClickHandler from "react-outside-click-handler";
import { toTitleCase } from "../../lib/utils/to-camelCase";
import { useAppSelector } from "../../redux/hooks/hook";
import { UserController } from "../../controllers/user/user.controller";
import {  type IExpertSignUp, type IUser } from "../../types/types";
import { ExpertController } from "../../controllers/expert/expert.controller";
import { expertValidationSchema } from "../../schemas/experts/experts";
import { toast } from "react-toastify";
import ApprovalPage from "./ApprovExpert";
import BasicAlerts from "../re_usables/AlertMessage";

type Section = "skills" | "language";

export default function ExpertProfile() {
  const user = useAppSelector((state) => state.auth.user);
  const [profileFile, setProfileFile] = useState<File | null>(null);
  const [profilePreview, setProfilePreview] = useState<string | null>(null);
  const [bannerFile, setBannerFile] = useState<File | null>(null);
  const [bannerPreview, setBannerPreview] = useState<string | null>(null);
  const [activeUser, setActiveUser] = useState<IUser | null>(null);
  const [termsAccepted, setTermsAccepted] = useState(false);
const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const currentUserDetails = async () => {
    const user = await UserController.findUser();
    setActiveUser(user);
  };
  useEffect(() => {
    if (!user?._id) return;
    currentUserDetails();
  }, [user]);
  const [toggleState, setToggleState] = useState<Record<Section, boolean>>({
    skills: false,
    language: false,
  });
  const [skillInput, setSkillInput] = useState("");
  const [showAlert, setShowAlert] = useState(false);
  const [languageInput, setLanguageInput] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  const formik = useFormik<IExpertSignUp>({
    initialValues: {
      firstName: "",
      lastName: "",
      phone: "",
      profession: "",
      location: "",
      experience: "",
      profileImage:null,
      about: "",
      skills: [],
      languages: [],
      termsVersion: "",
      privacyVersion: "",
    },
    validationSchema: expertValidationSchema,
    onSubmit: async(values) => {
      if(!profileFile){
        toast.error("Profile Image is required")
        return
      }
      alert("success")
      const result= await ExpertController.expertAccount(values,profileFile,bannerFile)
      console.log("success",result)
      if(result){
        setShowAlert(true)
     
      }
    },
  });

  const handleToggle = (key: Section) => {
    setToggleState((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };
  const handleAddSkills = (key: Section) => {
    if (skillInput.trim()) {
      formik.setFieldValue("skills", [
        ...formik.values.skills,
        skillInput.trim(),
      ]);
      setSkillInput("");
      setToggleState((prev) => ({
        ...prev,
        [key]: false,
      }));
    } else if (languageInput.trim()) {
      formik.setFieldValue("languages", [
        ...formik.values.languages,
        languageInput.trim(),
      ]);
      setLanguageInput("");
      setToggleState((prev) => ({
        ...prev,
        [key]: false,
      }));
    }
  };
  const handleCancelSkill = (key: Section) => {
    setSkillInput("");
    setLanguageInput("");
    setToggleState((prev) => ({
      ...prev,
      [key]: false,
    }));
  };

  useEffect(() => {
    if (toggleState && inputRef.current) {
      inputRef.current.focus();
    }
  }, [toggleState]);

  const handleRemove = (index: number, key: Section) => {
    switch (key) {
      case "skills":
        {
          const updatedSkills = formik.values.skills.filter(
            (_, ind) => ind !== index
          );
          formik.setFieldValue("skills", updatedSkills);
        }
        break;
      case "language":
        {
          const updatedLanguage = formik.values.languages.filter(
            (_, ind) => ind !== index
          );
          formik.setFieldValue("languages", updatedLanguage);
        }
        break;
    }
  };

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setProfileFile(file)
    setProfilePreview(URL.createObjectURL(file));
    formik.setFieldValue("profileFile",profileFile)
  };

  const handleBannerChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBannerPreview(URL.createObjectURL(file))
    setBannerFile(file)


      e.target.value = "";
  };

  useEffect(() => {
    return () => {
      if (profilePreview) URL.revokeObjectURL(profilePreview) ;
      if (bannerPreview) URL.revokeObjectURL(bannerPreview);
    };
  }, [profilePreview, bannerPreview]);  

         console.log("user",user)
     if(user?.expertId&&user.role==="CLIENT")return<ApprovalPage/>


  return (
    <div className="min-h-screen relative bg-gradient-to-tr from-primary/10 to-[#86a8e7] text-white px-5 md:px-20 pt-32   space-y-5">
      <div className=" h-52 md:h-60 w-full relative ">
        <div className=" h-32 md:h-40 w-full  text-[#895489] shadow-2xl  rounded-lg bg-gradient-to-tr from-[#86a8e7] via-[#6e8a9b] to-[#86a8e7]">
          {bannerPreview && (
            <img
              src={bannerPreview}
              alt="Banner Preview"
              className="absolute inset-0 h-40 w-full object-cover rounded-lg"
            />
          )}
          <div className="flex justify-end px-4 pt-2 text-black ">
            <label className="flex z-9 cursor-pointer flex-col items-center justify-center rounded-full w-10 h-10 shadow-2xl  border-gray-600 bg-gradient-to-tr from-[#86a8e7] via-[#6e8a9b] to-[#86a8e7] hover:border-[#041a05]">
              <CloudUpload />

              <input
                onChange={handleBannerChange}
                type="file"
                className="hidden"
              />
            </label>
          </div>
          <div className="absolute left-5  top-5/12 ">
            <label className={`flex h-32 w-32 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed  ${formik.touched.profileImage && formik.errors.profileImage?"border-red-300":"border-gray-600"}  bg-gradient-to-tr from-[#86a8e7] via-[#6e8a9b] to-[#86a8e7] hover:border-[#041a05]`}>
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
                    {formik.touched.profileImage && formik.errors.profileImage && (
                <p className="text-red-500 text-sm mt-1">
                  {formik.errors.profileImage}
                </p>
              )}
          </div>
{showAlert && <BasicAlerts />}
          <div className=" absolute left-5  top-8/12  ml-36 text-black bg-amber-40">
            <h1 className="text-2xl font-semibold ">{activeUser?.name}</h1>
            <p className="text-[#03222c]">{activeUser?.email}</p>
          </div>
        </div>
      </div>

      <div className=" md:px-8 bg-gradient-to-tr  ">
        <form onSubmit={formik.handleSubmit}>
        <div className="mt-8 rounded-lg border-2 border-gray-800 bg-gradient-to-tr from-primary/10 to-[#86a8e7] p-6">
          <h2 className="mb-6 text-lg font-semibold  text-black">
            Personal Information
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm text-black font-medium">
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
                className="w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 text-sm text-black focus:border-purple-600 focus:ring focus:ring-purple-600/20"
              />
                  {formik.touched.firstName && formik.errors.firstName && (
                <p className="text-red-500 text-sm mt-1">
                  {formik.errors.firstName}
                </p>
              )}
            </div>
            <div>
              <label className="mb-2 block text-sm text-black font-medium">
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
                className="w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 text-sm text-black focus:border-purple-600 focus:ring focus:ring-purple-600/20"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm text-black font-medium">
                Phone Number
              </label>
              <input
                 id="phone"
              name="phone"
              value={formik.values.phone}
              onBlur={formik.handleBlur}
              onChange={formik.handleChange}
                type="text"
                defaultValue="8138825296"
                className="w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 text-sm text-black focus:border-purple-600 focus:ring focus:ring-purple-600/20"
              />
                     {formik.touched.phone && formik.errors.phone && (
                <p className="text-red-500 text-sm mt-1">
                  {formik.errors.phone}
                </p>
              )}
            </div>
            <div>
              <label className="mb-2 block text-sm text-black font-medium">
                Experience (Decimal)
              </label>
              <input
                 id="experience"
              name="experience"
              value={formik.values.experience}
              onBlur={formik.handleBlur}
              onChange={formik.handleChange}
                type="number"
                defaultValue={0}
                className="w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 text-sm text-black focus:border-purple-600 focus:ring focus:ring-purple-600/20"
              />
                     {formik.touched.experience && formik.errors.experience && (
                <p className="text-red-500 text-sm mt-1">
                  {formik.errors.experience}
                </p>
              )}
            </div>
            <div>
              <label className="mb-2 block text-sm text-black font-medium">
                Location (Optional)
              </label>
              <input
                 id="location"
              name="location"
              value={formik.values.location}
              onBlur={formik.handleBlur}
              onChange={formik.handleChange}
                type="text"
                defaultValue="Kochi, Kerala, India"
                className="w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 text-sm text-black focus:border-purple-600 focus:ring focus:ring-purple-600/20"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm text-black font-medium">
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
                className="w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 text-sm text-black focus:border-purple-600 focus:ring focus:ring-purple-600/20"
              />
                     {formik.touched.profession && formik.errors.profession && (
                <p className="text-red-500 text-sm mt-1">
                  {formik.errors.profession}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-lg  border-2 border-gray-800 bg-gradient-to-tr from-primary/10 to-[#86a8e7] p-6">
          <h2 className="mb-4 text-lg font-semibold text-black ">About</h2>
          <textarea
             id="about"
              name="about"
              value={formik.values.about}
              onBlur={formik.handleBlur}
              onChange={formik.handleChange}
            rows={4}
            placeholder="Write about yourself..."
            className="w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 text-sm text-black focus:border-purple-600 focus:ring focus:ring-purple-600/20"
          />
                 {formik.touched.about && formik.errors.about && (
                <p className="text-red-500 text-sm mt-1">
                  {formik.errors.about}
                </p>
              )}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 ">
          <OutsideClickHandler
            onOutsideClick={() => {
              setToggleState((prev) => ({
                ...prev,
                skills: false,
              }));
            }}
          >
            <div className="rounded-lg border-2 flex overflow-y-auto  border-gray-800 bg-gradient-to-tr from-primary/10 to-[#86a8e7] p-6">
              <div className="w-1/3">
                <h2 className="mb-4 text-lg font-semibold text-black">
                  Skills & Expertise
                </h2>

                {!toggleState.skills ? (
                  <button
                    onClick={() => handleToggle("skills")}
                    className="px-4 py-2 rounded-lg border border-gray-700 text-black  hover:text-white transition"
                  >
                    + Add
                  </button>
                ) : (
                  <div className="md:flex items-center bg-red-0">
                    <input
                      ref={inputRef}
                      maxLength={12}
                      value={skillInput}
                      onChange={(e) => setSkillInput(e.target.value)}
                      className="rounded-md border py-2 border-gray-700  w-26 px-1 text-md text-black"
                      type="text"
                    />
                    <div className="flex justify-end">
                      <X
                        onClick={() => handleCancelSkill("skills")}
                        className="text-red-800"
                      />
                      <Check
                        onClick={() => handleAddSkills("skills")}
                        className="text-green-800"
                      />
                    </div>
                  </div>
                )}
                       {formik.touched.skills && formik.errors.skills && (
                <p className="text-red-500 text-sm mt-1">
                  {formik.errors.skills}
                </p>
              )}
              </div>
              <div className="w-8/12 ">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {formik.values.skills.map((skill, index) => (
                    <div className="relative   h-12  px-3  flex items-center justify-center ">
                      <span className="border overflow-x-scroll no-scrollbar px-3 py-1 w-full text-sm border-black whitespace-nowrap  rounded-md text-black flex items-center justify-center ">
                        {toTitleCase(skill)}
                        <X
                          onClick={() => handleRemove(index, "skills")}
                          className="absolute top-0 right-0 w-5 h-5 text-white border rounded-full bg-red-800"
                        />
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </OutsideClickHandler>

          <OutsideClickHandler
            onOutsideClick={() => {
              setToggleState((prev) => ({
                ...prev,
                language: false,
              }));
            }}
          >
            <div className="rounded-lg border-2 flex overflow-y-auto  border-gray-800 bg-gradient-to-tr from-primary/10 to-[#86a8e7] p-6">
              <div className="w-1/3">
                <h2 className="mb-4 text-lg font-semibold text-black">
                  Language
                </h2>

                {!toggleState.language ? (
                  <button
                    onClick={() => handleToggle("language")}
                    className="px-4 py-2 rounded-lg border border-gray-700 text-black  hover:text-white transition"
                  >
                    + Add
                  </button>
                ) : (
                  <div className="md:flex items-center">
                    <input
                      ref={inputRef}
                      maxLength={12}
                      value={languageInput}
                      onChange={(e) => setLanguageInput(e.target.value)}
                      className="rounded-md border py-2 border-gray-700  w-26 px-1 text-md text-black"
                      type="text"
                    />
                    <div className="flex justify-end">
                      <X
                        onClick={() => handleCancelSkill("language")}
                        className="text-red-800"
                      />
                      <Check
                        onClick={() => handleAddSkills("language")}
                        className="text-green-800"
                      />
                    </div>
                  </div>
                )}
                       {formik.touched.languages && formik.errors.languages && (
                <p className="text-red-500 text-sm mt-1">
                  {formik.errors.languages}
                </p>
              )}
              </div>
              <div className="w-8/12 ">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {formik.values.languages.map((language, index) => (
                    <div className="relative   h-12  px-3   flex items-center justify-center ">
                      <span className="border overflow-x-scroll no-scrollbar px-3 py-1 w-full text-sm border-black whitespace-nowrap  rounded-md text-black flex items-center justify-center ">
                        {toTitleCase(language)}
                        <X
                          onClick={() => handleRemove(index, "language")}
                          className="absolute top-0 right-0 w-5 h-5 text-white border rounded-full bg-red-800"
                        />
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </OutsideClickHandler>
        </div>

        <div className="mt-6 rounded-lg border-2 border-gray-800 bg-gradient-to-tr from-primary/10 to-[#86a8e7] p-6">
          <h2 className="mb-4 text-lg font-semibold text-black">
            Terms and Conditions
          </h2>
          <p className="text-sm text-gray-800 mb-2">
            By agreeing, you acknowledge that you have read and understood our
            terms.{" "}
            <a href="/terms-conditions" className="text-purple-600 underline">
              Terms and Condition
            </a>
          </p>
          <label className="flex items-center gap-2 mb-3">
            <input
                checked={termsAccepted}
    onChange={(e) => setTermsAccepted(e.target.checked)}
            type="checkbox" className="h-4 w-4" />
            <span className="font-medium text-black">
              I agree to the Terms and Conditions
            </span>
     
          </label>

          <p className="text-sm text-gray-800 mb-2">
            Your data will be processed in accordance with our privacy policy.{" "}
            <a href="/privacy-policy" className="text-purple-600 underline">
              Privacy and Policy
            </a>
          </p>
          <label className="flex items-center gap-2">
            <input 
                checked={privacyAccepted}
    onChange={(e) => setPrivacyAccepted(e.target.checked)}
            type="checkbox" className="h-4 w-4" />
            <span className="font-medium text-black">
              I agree to the Privacy Policy
            </span>
          </label>
        </div>

        <div className="flex justify-center md:justify-end gap-4 mt-6 py-6 ">
          <button className="px-6 py-2 rounded-lg border border-red-900 text-red-800 hover:bg-red-800 hover:text-white transition">
            Discard and Cancel
          </button>
          <button
          type="submit"
           disabled={!termsAccepted || !privacyAccepted}
          className={`px-6 py-2 rounded-lg border border-[#062603]  bg-green-800 hover:bg-[#062603] text-white transition  ${!termsAccepted || !privacyAccepted ? "opacity-50 cursor-not-allowed" : ""}`}>
            Save and Verify
          </button>
       
        </div>
        </form>
      </div>
    </div>
  );
}
