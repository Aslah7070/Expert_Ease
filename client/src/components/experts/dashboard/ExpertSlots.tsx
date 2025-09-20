import { useEffect, useState } from "react";
import dayjs, { Dayjs } from "dayjs";
import { AnimatedModalDemo } from "../../re_usables/animatedModal";
import {
  MultiTimeSlotPicker,
  type Slot,
} from "../../re_usables/TimeSlotPicker";
import { ExpertController } from "../../../controllers/expert/expert.controller";
import type { ExpertDaySlot } from "../../../types/types";

  const ExpertSlots = () => {


  const [currentMonth, setCurrentMonth] = useState(dayjs());
  const [selectedDates, setSelectedDates] = useState<
    { date: string; time: Slot[] }[]
  >([]);
  const [selected, setSelected] = useState<Slot[]>([]);
  console.log("?", selectedDates);
  const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  const startOfMonth = currentMonth.startOf("month");
  const endOfMonth = currentMonth.endOf("month");
  const startDate = startOfMonth.startOf("week");
  const endDate = endOfMonth.endOf("week");
  const [freeSlots,setFreeSlots]=useState<ExpertDaySlot[] >([])
  console.log("ada",freeSlots)

  useEffect(()=>{
         
     const findSlots=async()=>{
      const response=await ExpertController.findExpertSlots()
setFreeSlots(response)
     }

     findSlots()

  },[])



  const today = dayjs();

  const calendar = [];
  let date = startDate;
  while (date.isBefore(endDate) || date.isSame(endDate, "day")) {
    calendar.push(date);
    date = date.add(1, "day");
  }

  const toggleDateSelection = (day:Dayjs) => {
    if (day.isBefore(today, "day")) return;

    const dateStr = day.format("YYYY-MM-DD");

    setSelectedDates((prev) => {
      const exists = prev.find((d) => d.date === dateStr);
      if (exists) {
        return prev.filter((d) => d.date !== dateStr);
      } else {
        return [...prev, { date: dateStr, time: [] }];
      }
    });
  };

  const handleSubmit = async () => {
    setSelectedDates((prev) => {
      const updated = prev.map((dateItem) => {
        return {
          ...dateItem,
          time: dateItem.time,
        };
      });
      return updated;
    });

    await ExpertController.createExpertSlots(selectedDates);
  };

  const onCancel = () => {
    setSelectedDates((prev) =>
      prev.map((d) => ({
        ...d,
        time: d.time.filter(
          (slot) =>
            !selected.some(
              (s) =>
                s.startTime === slot.startTime && s.endTime === slot.endTime
            )
        ),
      }))
    );

    setSelected([]);
  };

  return (
    <div className="px-6">
      <div className="w-full max-w-7xl mx-auto mt-6 bg-white rounded-2xl shadow p-4">
        <div className="flex justify-between items-center mb-4">
          <button
            className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
            onClick={() => setCurrentMonth(currentMonth.subtract(1, "month"))}
          >
            Prev
          </button>
          <h2 className="text-lg font-bold">
            {currentMonth.format("MMMM YYYY")}
          </h2>
          <button
            className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
            onClick={() => setCurrentMonth(currentMonth.add(1, "month"))}
          >
            Next
          </button>
        </div>
        <div className="grid grid-cols-7 text-center font-semibold border-b pb-2">
          {days.map((day) => (
            <div key={day}>{day}</div>
          ))}
        </div>

        <div className="grid grid-cols-7">
          {calendar.map((day) => {
            const dayStr = day.format("YYYY-MM-DD");
            const isCurrentMonth = day.month() === currentMonth.month();
            const isToday = day.isSame(today, "day");
            const isSelected = selectedDates.some((d) => d.date === dayStr);
            const isPast = day.isBefore(today, "day");
              const hasFreeSlots = freeSlots.some(
  (slot) => dayjs(slot.date).format("YYYY-MM-DD") === dayStr
);

            return (
              <div
                key={dayStr}
                className={`relative border-r border-b p-2 text-sm min-h-[100px] 
                  ${!isCurrentMonth ? " text-gray-400" : ""}
                  ${isSelected ? "bg-blue-200" :hasFreeSlots ? "bg-green-100" : ""}
                  ${isPast ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
                 
                `}
                onClick={() => toggleDateSelection(day)}
              >
                <div
                  className={`font-medium w-6 h-6 flex items-center justify-center rounded-full 
                    ${isToday ? "bg-blue-500 text-white" : ""}
                  `}
                >
                  
                  {day.date()}
                </div>
                <div className="mt-1 space-y-1"></div>
              </div>
            );
          })}
        </div>
        <div className="flex justify-end space-x-3 mt-4">
          <button
            className="px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 transition"
            onClick={() => setSelectedDates([])}
          >
            Cancel
          </button>
          <AnimatedModalDemo
            title="Continue"
            btn1="Cancel"
            btn2="Confirm"
            onSubmit={handleSubmit}
            onCancel={onCancel}
          >
            <MultiTimeSlotPicker
              setSelectedDates={setSelectedDates}
              setSelected={setSelected}
              selected={selected}
            />
          </AnimatedModalDemo>
        </div>
      </div>
    </div>
  );
};

export default ExpertSlots;
