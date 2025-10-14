import {  useState } from "react";
import dayjs, { Dayjs } from "dayjs";
import { AnimatedModalDemo } from "../../re_usables/animatedModal";
import {
  MultiTimeSlotPicker,
  type Slot,
} from "../../re_usables/TimeSlotPicker";
import { ExpertController } from "../../../controllers/expert/expert.controller";
import type {  SlotDate } from "../../../types/types";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ModalTrigger } from "../../ui/animatedModal";
import { SpinnerCustom } from "../../re_usables/LoadSpinner";

  const ExpertSlots = () => {

   const [loading,setLoading]=useState(false)
  const [currentMonth, setCurrentMonth] = useState(dayjs());
  const month = currentMonth.month() + 1;
const year = currentMonth.year();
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
const queryClient = useQueryClient();

    const { data } = useQuery({
    queryKey: ["availableSlots", month, year],
    queryFn: () => ExpertController.findExpertSlotsMonthBased(month, year),

    staleTime: 5 * 60 * 1000,
  });

  console.log("month based",data)
  
    const freeSlots:SlotDate[] = data?.slots || [];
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
    setLoading(true)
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

     queryClient.invalidateQueries({ queryKey: ["availableSlots"] });
          setSelectedDates([]);
      setSelected([]);
        setLoading(false)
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


  const handlePrevMonth=()=>{
    setCurrentMonth(currentMonth.subtract(1, "month"))
  }
  const hadndleNextMonth=()=>{
    setCurrentMonth(currentMonth.add(1, "month"))
  }

  return (
    <div className="px-6">
      <div className="w-full max-w-7xl mx-auto mt-6 bg-white rounded-2xl shadow p-4">
        <div className="flex justify-between items-center mb-4">
          <button
            className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
            onClick={() => handlePrevMonth()}
          >
            Prev
          </button>
          <h2 className="text-lg font-bold">
            {currentMonth.format("MMMM YYYY")}
          </h2>
          <button
            className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
            onClick={() => hadndleNextMonth()}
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
    className={`px-4 py-2 ${selectedDates.length !== 0&&"text-red-700"} bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 transition h-10 flex items-center`}
    onClick={() => setSelectedDates([])}
  >
    Cancel
  </button>
          <AnimatedModalDemo
          title={
<button
  disabled={selectedDates.length === 0}
  className={`h-10 flex items-center justify-center rounded-lg px-4 transition
    ${selectedDates.length === 0
      ? "bg-gray-300 text-gray-500 cursor-not-allowed"
      : "bg-green-700 text-white hover:bg-green-800"}`
  }
>
  <ModalTrigger className="w-full h-full flex items-center justify-center">
    Continue
  </ModalTrigger>
</button>
    }
            btn1={<>
            
             <button 
            onClick={onCancel}
            className={`px-2 py-1 ${selected.length !== 0&&"!text-red-700"}  bg-gray-200  dark:bg-black dark:border-black dark:text-white border border-gray-300 rounded-md text-sm w-28`}>
          Cancel
            </button>
            </>}
            btn2={<>
              <button 
            onClick={handleSubmit}
            className={`bg-black  text-white flex justify-center dark:bg-white dark:text-black text-sm px-2 py-1 rounded-md border border-black w-28
             ${selected.length === 0
      ? "bg-gray-300 text-gray-500 !cursor-not-allowed"
      : "!bg-green-700 text-white hover:bg-green-800"}
            `}>
              {
               loading? <SpinnerCustom/>:" Confirm"
              }
           
            </button>
            </>}
         
        
            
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
