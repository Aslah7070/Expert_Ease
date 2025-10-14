/* eslint-disable @typescript-eslint/no-explicit-any */

import { DrawerHeader, DrawerTitle } from "../ui/drawer";
import { BookingCalendar } from "../re_usables/calender";
import TimeSlotPicker, { type Slot } from "../re_usables/TimeSlotPicker";
import { useState } from "react";
import { UserController } from "../../controllers/user/user.controller";
import { useQuery } from "@tanstack/react-query";
import dayjs, { Dayjs } from "dayjs";
import { AlertDialogBox } from "../re_usables/AlertModal";

type BookingDrower = {
  id: string;
  onClose: () => void;
  expertName:string
  expertProfession:string,
  expertPrice:number
};

const BookingDrower = ({ id,expertName,expertProfession,expertPrice,onClose }: BookingDrower) => {
  const [date, setDate] = useState<Date | undefined>();
  const [currentMonth, setCurrentMonth] = useState<Dayjs>(dayjs());

  const [selected, setSelected] = useState<Slot | null>(null);
  const month = currentMonth?.month() + 1;
  const year = currentMonth?.year();

  const { data } = useQuery({
    queryKey: ["availableSlots", id, month, year],
    queryFn: () => UserController.findExpertSlotsMonthBased(month, year, id),

    staleTime: 5 * 60 * 1000,
  });
console.log("doi",data)
  const selectedDateData = date
    ? data?.slots?.find(
        (slot: { date: string | number | Date }) =>
          new Date(slot.date).toDateString() === date.toDateString()
      )
    : undefined;
  const availableSlots =
    selectedDateData?.slots?.map((s: { startTime: any }) => s.startTime) || [];

  const handleMonthChange = (newMonth: Date | dayjs.Dayjs) => {
    setCurrentMonth(dayjs(newMonth));
  };

  return (
    <div className=" w-full  bg-red-0 ">
      <DrawerHeader>
        <DrawerTitle className="text-white">Schedule Your Session</DrawerTitle>
      </DrawerHeader>
      <div className="p-4 pb-0  ">
        <div className=" ">
          <div className=" flex justify-center space-x-6 ">
            <div>
              <div className="flex space-x-6 pb-2">
                <div className="h-full space-y-4">
                  {" "}
                  <BookingCalendar
                    availableDates={data?.slots}
                    date={date}
                    setDate={setDate}
                    setSelected={setSelected}
                    onMonthChange={handleMonthChange}
                  />
                </div>

                <div className=" space-y-4">
                  <TimeSlotPicker
                    availableSlots={availableSlots}
                    setSelected={setSelected}
                    selected={selected}
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-2 ">
                <button
                  onClick={() => {
                    setDate(undefined);
                    setSelected(null);
                  }}
                  disabled={!date}
                  className={` py-1 px-3 rounded-md border ${
                    date
                      ? "bg-white text-red-800 border-red-700"
                      : "bg-gray-300 text-gray-500 border-gray-300 cursor-not-allowed"
                  }`}
                >
                  Cancel
                </button>
                

           <AlertDialogBox
           modalWidth="w-[600px]"
  triggerLabel={<span>Continue</span>}
  title="Confirm Your Booking"
  description={
    <div className="space-y-4 ">
   
      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-md">
        <h4 className="font-semibold text-yellow-800">
          Please confirm your booking
        </h4>
        <p className="text-sm text-yellow-700 mt-1 leading-relaxed">
          Confirm your session booking. After confirming, a payment link will be
          sent to your WhatsApp within 1 hour. Please complete the payment to
          finalize your booking. Your session will be confirmed once the
          payment is completed.
        </p>
      </div>


      <div className="bg-gray-50 rounded-lg p-4 border space-y-3">
        <h4 className="font-semibold text-gray-800">Confirmation details</h4>
        <div className="text-sm text-gray-700 grid grid-cols-2 gap-y-2">
          <p className="font-medium">Mentor Name:</p>
          <p>{expertName}</p>

          <p className="font-medium">Profession:</p>
          <p>{expertProfession}</p>

          <p className="font-medium">Session Date:</p>
          <p>{date ? dayjs(date).format("MMM D, YYYY") : "Not selected"}</p>

          <p className="font-medium">Session Time:</p>
          <p>
            {selected
              ? typeof selected === "string"
                ? selected
                : `${(selected as any)?.startTime || ""} - ${
                    (selected as any)?.endTime || ""
                  }`
              : "Not selected"}
          </p>

          <p className="font-medium">Session Fee:</p>
          <p>₹{expertPrice}</p>
        </div>
      </div>
    </div>
  }
  actionText="Confirm"
  cancelText="Cancel"
  triggerVariant="default"
  disabled={!date || !selected}
  onAction={() => {
  
    onClose();
  }}
/>


              </div>       
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingDrower;
