/* eslint-disable @typescript-eslint/no-explicit-any */

import * as React from "react"

import { Calendar } from "../ui/calender"
import dayjs from "dayjs";
import type { Slot } from "./TimeSlotPicker";

type AvailableDate = {
  date: string; 
  [key: string]: any; 
};

type BookingCalendarProps = {
  date: Date | undefined;
  setDate: React.Dispatch<React.SetStateAction<Date | undefined>>;
  setSelected: React.Dispatch<React.SetStateAction<Slot | null>>; 
  availableDates?: AvailableDate[];
  onMonthChange?: (month: Date) => void; 
};

export function BookingCalendar({date,setDate,availableDates,onMonthChange,setSelected}:BookingCalendarProps) {

  const availableDateStrings = availableDates?.map((d) =>
    dayjs(d.date).format("YYYY-MM-DD")
  );

  const isAvailable = (day: Date): boolean =>
    availableDateStrings?.includes(dayjs(day).format("YYYY-MM-DD")) ?? false;



  return (
    <Calendar
      mode="single"
       selected={date}
          onMonthChange={onMonthChange}
        modifiers={{
        available: isAvailable, 
      }}
    
  onSelect={(selectedDate) => {
        setDate(selectedDate);
        setSelected(null)
      }}
       modifiersClassNames={{
        available:
          " text-green-900 font-semibold rounded-full ",
        selected:
          "border border-white text-white font-semibold rounded-full",
        disabled:
          "opacity-40 cursor-not-allowed text-gray-500", // reduce opacity for unavailable
      }}
      disabled={(day) => !isAvailable(day)} // disables unavailable dates
      className="rounded-md border flex justify-center py-12 w-72 h-full shadow-sm"
      captionLayout="dropdown"
    />
  )
}


