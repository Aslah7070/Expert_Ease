
import { 

  ChevronLeft,
  ChevronRight,
  Play,
  MoreHorizontal,
  Zap,
  Palette
} from 'lucide-react';
import { ExpertProfilePage } from './ExpertProfile';
import { BookingCard } from './BookedCard';
import { PaginationDemo } from '../../re_usables/PaginationUi';

const ExpertCentralDashboard = () => {

  // Calendar data
  const daysOfWeek = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  // const calendarDays = [
  //   [27, 28, 29, 30, 1, 2, 3],
  //   [4, 5, 6, 7, 8, 9, 10],
  //   [11, 12, 13, 14, 15, 16, 17],
  //   [18, 19, 20, 21, 22, 23, 24],
  //   [25, 26, 27, 28, 29, 30, 31]
  // ];

  

  const scheduleItems = [
    { time: '12:00', title: 'One to one', type: 'CEO', color: 'bg-yellow-400' },
    { time: '13:40', title: 'Design brainstorm', type: 'Creative director', color: 'bg-blue-500' },
    { time: '17:00', title: 'Project startup', type: 'Art director', color: 'bg-green-500' },
    { time: '9:00', title: 'Design review', type: 'Art director', color: 'bg-green-500' }
  ];

   const bookings = [
    {
      userName: "Kevin Nunez",
      service: "UX Design Consultation",
      date: "Sep 14, 2025",
      time: "10:00 AM",
      status: "Completed",
      photo:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
    },
    {
      userName: "Sarah Lee",
      service: "Frontend Mentorship",
      date: "Sep 16, 2025",
      time: "2:30 PM",
      status: "Pending",
      photo: "https://randomuser.me/api/portraits/women/44.jpg",
    },
     {
      userName: "Kevin Nunez",
      service: "UX Design Consultation",
      date: "Sep 14, 2025",
      time: "10:00 AM",
      status: "Completed",
      photo:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
    },
    {
      userName: "Sarah Lee",
      service: "Frontend Mentorship",
      date: "Sep 16, 2025",
      time: "2:30 PM",
      status: "Pending",
      photo: "https://randomuser.me/api/portraits/women/44.jpg",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-22 bg-gradient-to-tr from-primary/10 to-primary/30 ">


        <div className="flex ">
      <div className="flex-1 p-8 bg-amber-0">
        <div className="grid grid-cols-12 gap-6 h-full">
          
         <ExpertProfilePage/>

          {/* Middle Section */}
          <div className="col-span-5 space-y-6">
            {/* Activity Chart */}
           
            <div className="bg-white rounded-2xl p-6">
        <div className='flex justify-start space-x-2 mb-5'>
              <button className='border shadow-2xl text-black border-black px-5 rounded-md font-semibold ' >All</button>
              <button className='border shadow-2xl text-black border-black px-5 rounded-md font-semibold'>Pending</button>
              <button className='border shadow-2xl text-black border-black px-5 rounded-md font-semibold'>Completed</button>
              <button className='border shadow-2xl text-black border-black px-5 rounded-md font-semibold'>Rejected</button>
        </div>
                  {/* <BookedList/> */}
                     {bookings.map((booking, index) => (
        <BookingCard key={index} {...booking} />
      ))}
   <div className='bg-red-00 py-3 flex items-center'>
       <PaginationDemo />
   </div>
              {/* <div className="flex justify-center mb-6">
                <div className="relative">
                  <div className="grid grid-cols-2 gap-4 w-full mb-6">
                <div className="bg-pink-100 p-4 rounded-2xl text-center">
                  <div className="text-2xl font-bold text-pink-600 mb-1">697</div>
                  <div className="text-xs text-pink-600 mb-2">days</div>
                  <div className="flex items-center justify-center text-pink-600">
                    <Clock className="w-3 h-3 mr-1" />
                    <span className="text-xs">In company</span>
                  </div>
                </div>
                
                <div className="bg-green-100 p-4 rounded-2xl text-center">
                  <div className="text-2xl font-bold text-green-600 mb-1">41</div>
                  <div className="text-xs text-green-600 mb-2">projects</div>
                  <div className="flex items-center justify-center text-green-600">
                    <div className="w-3 h-3 bg-green-500 rounded-full mr-1"></div>
                    <span className="text-xs">Completed</span>
                  </div>
                </div>
                
                <div className="bg-blue-100 p-4 rounded-2xl text-center">
                  <div className="text-2xl font-bold text-blue-600 mb-1">3</div>
                  <div className="text-xs text-blue-600 mb-2">projects</div>
                  <div className="flex items-center justify-center text-blue-600">
                    <Users className="w-3 h-3 mr-1" />
                    <span className="text-xs">In progress</span>
                  </div>
                </div>
                
                <div className="bg-orange-100 p-4 rounded-2xl text-center">
                  <div className="text-2xl font-bold text-orange-600 mb-1">$5,790</div>
                  <div className="flex items-center justify-center text-orange-600">
                    <span className="text-xs">💰 Salary</span>
                  </div>
                </div>
              </div>
                  <svg className="w-32 h-32 transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="#e5e7eb"
                      strokeWidth="8"
                      fill="none"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="#10b981"
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 56 * 0.68} ${2 * Math.PI * 56}`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">68%</div>
                      <div className="text-xs text-gray-500">Weekly activity</div>
                    </div>
                  </div>
                </div>
              </div> */}

             
            </div>


        
            {/* Time Tracking */}
            <div className="bg-white rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Time tracking</h3>
              
              <div className="bg-gray-50 rounded-xl p-4 mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-500">Banking app</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-gray-900">03:37:52</span>
                  <button className="bg-blue-500 text-white p-2 rounded-full">
                    <Play className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Zap className="w-5 h-5 text-blue-500" />
                    <div>
                      <div className="text-sm font-medium text-gray-900">UX Researching</div>
                      <div className="text-xs text-gray-500">01:12:32</div>
                    </div>
                  </div>
                  <MoreHorizontal className="w-4 h-4 text-gray-400" />
                </div>
                
                <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Palette className="w-5 h-5 text-gray-400" />
                    <div>
                      <div className="text-sm text-gray-500">Wireframing</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* StaffCentral Promo */}
            <div className="bg-gradient-to-br from-blue-500 to-teal-400 rounded-2xl p-6 text-white">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-6 h-6 bg-white rounded-lg flex items-center justify-center">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                </div>
                <span className="font-semibold">StaffCentral</span>
                <span className="bg-pink-500 text-white text-xs px-2 py-1 rounded">Premium</span>
              </div>
              
              <h3 className="text-xl font-bold mb-4">Find employees and manage your workflow</h3>
              
              <div className="flex items-center space-x-2">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 bg-white rounded-full border-2 border-blue-400"></div>
                  <div className="w-8 h-8 bg-white rounded-full border-2 border-blue-400"></div>
                  <div className="w-8 h-8 bg-white rounded-full border-2 border-blue-400"></div>
                </div>
                <span className="text-sm">150+ users</span>
              </div>
            </div>
          </div>

          {/* Right Section */}
          <div className="col-span-3 space-y-6">
            {/* Working Format */}
            <div className="bg-white rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-gray-500">Working format</span>
                <span className="text-xs text-gray-400">Details</span>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-green-500 text-white p-4 rounded-xl text-center">
                  <div className="text-2xl font-bold mb-1">42%</div>
                  <div className="text-xs">Remote</div>
                </div>
                <div className="bg-blue-500 text-white p-4 rounded-xl text-center">
                  <div className="text-2xl font-bold mb-1">58%</div>
                  <div className="text-xs">Hybrid</div>
                </div>
              </div>
            </div>

            {/* Calendar */}
            <div className="bg-white rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <button>
                  <ChevronLeft className="w-5 h-5 text-gray-400" />
                </button>
                <h3 className="font-semibold text-gray-900">July 2024</h3>
                <button>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              <div className="grid grid-cols-7 gap-1 mb-2">
                {daysOfWeek.map((day, index) => (
                  <div key={index} className="text-center text-xs text-gray-500 py-2">
                    {day}
                  </div>
                ))}
              </div>

              {/* <div className="grid grid-cols-7 gap-1">
                {calendarDays.map((week, weekIndex) =>
                  week.map((day, dayIndex) => (
                    <button
                      key={`${weekIndex}-${dayIndex}`}
                      className={`
                        text-center text-xs py-2 rounded
                        ${!isCurrentMonth(day, weekIndex) ? 'text-gray-300' : 'text-gray-700'}
                        ${isSelected(day, weekIndex) ? 'bg-blue-500 text-white font-bold' : ''}
                        ${isToday(day, weekIndex) && !isSelected(day, weekIndex) ? 'bg-gray-100' : ''}
                        hover:bg-gray-100
                      `}
                    >
                      {day}
                    </button>
                  ))
                )}
              </div> */}

              {/* Schedule */}
              <div className="mt-6 space-y-3">
                {scheduleItems.map((item, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="text-xs text-gray-500 min-w-12">{item.time}</div>
                    <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-900">{item.title}</div>
                      <div className="text-xs text-gray-500">{item.type}</div>
                    </div>
                    <div className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center">
                      <span className="text-xs">📹</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
        </div>

      
    </div>
  );
};

export default ExpertCentralDashboard;