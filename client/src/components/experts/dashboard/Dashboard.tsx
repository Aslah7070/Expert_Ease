import { ArrowDown, BetweenVerticalEnd, ChevronLeft, ChevronRight } from "lucide-react";
import { ExpertProfilePage } from "./ExpertProfile";
import { BookingCard } from "./BookedCard";
import BasicDateCalendar from "./CalenderExpert";
import { Link } from "react-router-dom";
import { ExpertController } from "../../../controllers/expert/expert.controller";
import { AnimatedModalDemo } from "../../re_usables/animatedModal";
import SlotCard from "./SlotSpaces";
import type { IExpert, SlotDate } from "../../../types/types";
import { useQuery } from "@tanstack/react-query";
import { ProfileColSkeleton } from "../../skeltens/expertHome/ProfileCol";
import { BookingCardSkeleton } from "../../skeltens/expertHome/BookingCarSkelton";
import { SlotCardSkeleton } from "../../skeltens/expertHome/SlotsCardSkelton";
import { CalendarScheduleSkeleton } from "../../skeltens/expertHome/CalenderSheduledSkelton";
import { FilterButtonsSkeleton } from "../../skeltens/expertHome/FilterSkeltonBtns";
import { useState } from "react";



export const ExpertCentralDashboard = () => {
  const [page, setPage] = useState(1);
  const limit = 6;
  const { data: activeExpert, isLoading } = useQuery<Partial<IExpert>>({
    queryKey: ["activeExpert"],
    queryFn: () => ExpertController.findExpertActive(),
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    refetchInterval: false,
  });

  const { data } = useQuery({
    queryKey: ["availableSlots", page, limit],
    queryFn: () => ExpertController.findExpertSlots(page, limit),

    staleTime: 5 * 60 * 1000,
  });

  console.log("daitaia", data);

  const availableSlots:SlotDate[] = data?.slots || [];
  const totalPages = data?.pages || 1;
  const scheduleItems = [
    {
      date: "22",
      istrue: true,
      time: "12:00",
      title: "Today",
      color: "bg-transparent",
    },
    {
      date: "8",
      istrue: false,
      time: "13:40",
      title: "Meeting Zoon",
      color: "bg-green-700",
    },
    {
      date: "7",
      istrue: false,
      time: "17:00",
      title: "Meeting Over",
      color: "bg-gray-500",
    },
    {
      date: "9",
      istrue: false,
      time: "9:00",
      title: "Selected Day",
      color: "bg-blue-700",
    },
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

  const handleSubmit = () => {};

  const onCancel = () => {};

  return (
    <div className="min-h-screen bg-gray-50  bg-gradient-to-tr from-primary/10 to-primary/30">
      <div className="flex">
        <div className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
            <div className="col-span-12 lg:col-span-4">
              {isLoading ? (
                <ProfileColSkeleton />
              ) : (
                activeExpert && (
                  <ExpertProfilePage activeExpert={activeExpert as IExpert} />
                )
              )}
            </div>

            <div className="col-span-12 lg:col-span-5 space-y-6">
              <div className="bg-white rounded-2xl p-4 sm:p-6">
                {!isLoading ? (
                  <div className="flex flex-wrap gap-2 mb-5">
                    {["All", "Pending", "Completed", "Rejected"].map(
                      (label) => (
                        <button
                          key={label}
                          className="border shadow text-black border-black px-3 sm:px-5 py-1 rounded-md font-semibold text-sm"
                        >
                          {label}
                        </button>
                      )
                    )}
                  </div>
                ) : (
                  <FilterButtonsSkeleton />
                )}

                <div className="max-h-80 overflow-y-auto scrollbar-hide space-y-3">
                  {bookings.map((booking, index) =>
                    isLoading ? (
                      <BookingCardSkeleton />
                    ) : (
                      <BookingCard key={index} {...booking} />
                    )
                  )}
                </div>
                <div className="py-3 flex justify-center items-center">
                  <div className="border border-black rounded-full p-1">
                    <ArrowDown />
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-2xl p-2 ">
              <div className="border-b-2 flex justify-between items-center px-3">
                  <p className="text-black  py-2 border-black">
                  Your Free Time
                </p>
                <div className="flex justify-center items-center mb-2 gap-4">
                  <button
                    onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                    disabled={page === 1}
                    className="px-2 py-1 bg-gray-200 rounded disabled:opacity-50"
                  >
               <ChevronLeft />
                  </button>

                  <span className="font-medium">{page}</span>

                  <button
                    onClick={() =>
                      setPage((prev) => Math.min(prev + 1, totalPages))
                    }
                    disabled={page === totalPages}
                    className="px-2 py-1 bg-gray-200 rounded disabled:opacity-50"
                  >
                 <ChevronRight />
                  </button>
                </div>
              </div>

                <div className="grid grid-cols-1 md:grid-cols-2 scrollbar-thin pt-2   p-2 overflow-auto max-h-96 gap-4">
                  {isLoading
                    ? Array.from({ length: 4 }).map((_, i) => (
                        <SlotCardSkeleton key={i} />
                      ))
                    : availableSlots.map((item) => (
                        <SlotCard
                          key={item._id}
                          date={item.date}
                          slots={item.slots}
                        />
                      ))}
                </div>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-3 space-y-6">
              <div className="bg-white rounded-2xl p-4 sm:p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-medium text-gray-500">
                    Working format
                  </span>
                  <span className="text-xs text-gray-400">Details</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-3">
                  <Link
                    to="/expert/slots"
                    className="bg-green-500 text-white p-3 rounded-xl text-center"
                  >
                    <div className="text-xl sm:text-2xl font-bold mb-1 flex justify-center">
                      <BetweenVerticalEnd size={24} />
                    </div>
                    <div className="text-xs">Slots</div>
                  </Link>

                  <div className=" bg-green-700 text-white p-3 rounded-xl text-center">
                    <AnimatedModalDemo
                      title="CheckSlots"
                      btn1="Cancel"
                      btn2="Confirm"
                      onSubmit={handleSubmit}
                      onCancel={onCancel}
                    >
                      {/* <MultiTimeSlotPicker  setSelectedDates={setSelectedDates} setSelected={setSelected} selected={selected} /> */}
                      <h1>adsf</h1>
                    </AnimatedModalDemo>
                  </div>
                </div>
              </div>

              {!isLoading ? (
                <div className="bg-white text-black rounded-2xl flex flex-col items-center ">
                  <BasicDateCalendar />
                  <div className="space-y-3 border-t py-4 w-full">
                    {scheduleItems.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center w-full px-3 sm:px-5 space-x-3"
                      >
                        <div
                          className={`text-xs ${
                            item.color
                          } flex items-center justify-center rounded-full ${
                            item.istrue && "border border-black"
                          } h-6 w-6 ${
                            item.istrue ? "text-black" : "text-white"
                          } min-w-5`}
                        >
                          {item.date}
                        </div>
                        <div className="flex-1">
                          <div className="text-sm font-medium text-gray-900">
                            {item.title}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <CalendarScheduleSkeleton />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
