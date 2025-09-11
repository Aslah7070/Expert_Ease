

export const ExpertProfilePage = () => {
  return (
    
       

        <div className="col-span-4 bg-white rounded-2xl p-6">
  <div className="flex flex-col items-center text-center">
    {/* Banner + Profile Image */}
    <div className="md:h-40 w-full relative">
      <div className="h-32 md:h-36 w-full shadow-2xl rounded-lg bg-gradient-to-tr from-[#86a8e7] via-[#6e8a9b] to-[#86a8e7]">
        <img
          src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800&h=400&fit=crop"
          className="absolute inset-0 h-36 w-full object-cover rounded-lg"
          alt="Banner"
        />

        <div className="absolute top-8/12 left-1/2 transform -translate-x-1/2 w-24">
          <img
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face"
            alt="Profile Preview"
            className="h-24 w-24 rounded-full border-4 border-white shadow-lg object-cover"
          />
        </div>
      </div>
    </div>

    {/* Basic Info */}
    <div className="mt-14 mb-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-1">Kevin Nunez</h2>
      <p className="text-gray-500 mb-2">Middle UX Designer</p>
      <p className="text-sm text-gray-600 mb-2">k_nunez@bluewave.it</p>
      <p className="text-xs text-gray-500">Joined on</p>
      <p className="text-sm font-medium text-gray-900">Sep 12, 2022</p>
    </div>

    {/* About */}
    <div className="w-full text-left mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-2">About</h3>
      <p className="text-sm text-gray-600">
        Passionate UX designer with 5 years of experience creating user-friendly
        interfaces and improving customer journeys.
      </p>
    </div>

    {/* Location */}
    <div className="w-full text-left mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-2">Location</h3>
      <p className="text-sm text-gray-600">New York, USA</p>
    </div>

    {/* Skills */}
    <div className="w-full text-left mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-2">Skills</h3>
      <div className="flex flex-wrap gap-2">
        {["React", "TailwindCSS", "UX Research", "Wireframing"].map((skill, index) => (
          <span
            key={index}
            className="px-3 py-1 bg-indigo-100 text-indigo-700 text-sm rounded-full shadow-sm"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>

    {/* Languages */}
    <div className="w-full text-left mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-2">Languages</h3>
      <div className="flex flex-wrap gap-2">
        {["English", "Spanish", "French"].map((lang, index) => (
          <span
            key={index}
            className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full shadow-sm"
          >
            {lang}
          </span>
        ))}
      </div>
    </div>

    {/* Edit Button */}
    <div className="w-full flex justify-center">
      <button className="px-6 py-2 bg-primary text-white rounded-lg shadow-md hover:bg-indigo-800 transition">
        Edit Profile
      </button>
    </div>
  </div>
</div>


  )
}


