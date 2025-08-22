

export default function ExpertProfile() {
  return (
    <div className="min-h-screen relative bg-gradient-to-tr from-primary/10 to-[#86a8e7] text-white px-20 pt-32   space-y-5">
 
      <div className="h-40 w-full  text-[#895489] shadow-2xl  rounded-lg bg-gradient-to-tr from-[#86a8e7] via-[#6e8a9b] to-[#86a8e7]" />

   
      <div className=" px-8 bg-gradient-to-tr  ">

        <div className="absolute  top-2/12 ">
          <label className="flex h-32 w-32 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-600 bg-gradient-to-tr from-[#86a8e7] via-[#6e8a9b] to-[#86a8e7] hover:border-[#041a05]">
            <span className="text-xs text-gray-400">Click to Upload</span>
            <span className="text-xs text-gray-400">Profile image</span>
            <input type="file" className="hidden" />
          </label>
        </div>

       
        <div className=" ml-36 text-black bg-amber-40">
          <h1 className="text-2xl font-semibold ">Aslah</h1>
          <p className="text-[#03222c]">aslah.c77@gmail.com</p>
        </div>

       
        <div className="mt-8 rounded-lg border-2 border-gray-800 bg-gradient-to-tr from-primary/10 to-[#86a8e7] p-6">
          <h2 className="mb-6 text-lg font-semibold  text-black">Personal Information</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm text-black font-medium">First Name</label>
              <input
                type="text"
                placeholder="Enter first name"
                className="w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 text-sm text-black focus:border-purple-600 focus:ring focus:ring-purple-600/20"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm text-black font-medium">Last Name</label>
              <input
                type="text"
                placeholder="Enter last name"
                className="w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 text-sm text-black focus:border-purple-600 focus:ring focus:ring-purple-600/20"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm text-black font-medium">Phone Number</label>
              <input
                type="text"
                defaultValue="8138825296"
                className="w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 text-sm text-black focus:border-purple-600 focus:ring focus:ring-purple-600/20"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm text-black font-medium">Experience (Decimal)</label>
              <input
                type="number"
                defaultValue={0}
                className="w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 text-sm text-black focus:border-purple-600 focus:ring focus:ring-purple-600/20"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm text-black font-medium">Location (Optional)</label>
              <input
                type="text"
                defaultValue="Kochi, Kerala, India"
                className="w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 text-sm text-black focus:border-purple-600 focus:ring focus:ring-purple-600/20"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm text-black font-medium">Profession</label>
              <input
                type="text"
                placeholder="Enter profession"
                className="w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 text-sm text-black focus:border-purple-600 focus:ring focus:ring-purple-600/20"
              />
            </div>
          </div>
        </div>

   
        <div className="mt-6 rounded-lg  border-2 border-gray-800 bg-gradient-to-tr from-primary/10 to-[#86a8e7] p-6">
          <h2 className="mb-4 text-lg font-semibold text-black ">About</h2>
          <textarea
            rows={4}
            placeholder="Write about yourself..."
            className="w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 text-sm text-black focus:border-purple-600 focus:ring focus:ring-purple-600/20"
          />
        </div>

         <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-lg border-2 border-gray-800 bg-gradient-to-tr from-primary/10 to-[#86a8e7] p-6">
            <h2 className="mb-4 text-lg font-semibold text-black">Skills & Expertise</h2>
            <button className="px-4 py-2 rounded-lg border border-gray-700 text-black hover:bg-purple-600 hover:text-white transition">
              + Add
            </button>
          </div>
          <div className="rounded-lg border-2 border-gray-800 bg-gradient-to-tr from-primary/10 to-[#86a8e7] p-6">
            <h2 className="mb-4 text-lg font-semibold text-black">Languages</h2>
            <button className="px-4 py-2 rounded-lg border border-gray-700 text-black hover:bg-purple-600 hover:text-white transition">
              + Add
            </button>
          </div>
        </div>

         <div className="mt-6 rounded-lg border-2 border-gray-800 bg-gradient-to-tr from-primary/10 to-[#86a8e7] p-6">
          <h2 className="mb-4 text-lg font-semibold text-black">Terms and Conditions</h2>
          <p className="text-sm text-gray-800 mb-2">
            By agreeing, you acknowledge that you have read and understood our terms.{" "}
            <a href="#" className="text-purple-600 underline">Terms and Condition</a>
          </p>
          <label className="flex items-center gap-2 mb-3">
            <input type="checkbox" className="h-4 w-4" />
            <span className="font-medium text-black">I agree to the Terms and Conditions</span>
          </label>

          <p className="text-sm text-gray-800 mb-2">
            Your data will be processed in accordance with our privacy policy.{" "}
            <a href="#" className="text-purple-600 underline">Privacy and Policy</a>
          </p>
          <label className="flex items-center gap-2">
            <input type="checkbox" className="h-4 w-4" />
            <span className="font-medium text-black">I agree to the Privacy Policy</span>
          </label>
        </div>

          <div className="flex justify-end gap-4 mt-6 py-6">
          <button className="px-6 py-2 rounded-lg border border-red-900 text-red-800 hover:bg-red-800 hover:text-white transition">
            Discard and Cancel
          </button>
          <button className="px-6 py-2 rounded-lg border border-[#062603]  bg-green-800 hover:bg-[#062603] text-white transition">
            Save and Verify
          </button>
        </div>

      </div>
    </div>
  );
}
