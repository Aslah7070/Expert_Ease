import { useState } from "react";

export type Slot = { startTime: string; endTime: string };
const timeSlots = [
  "10:00 AM - 11:00 AM",
  "11:00 AM - 12:00 PM",
  "12:00 PM - 1:00 PM",
  "1:00 PM - 2:00 PM",
  "2:00 PM - 3:00 PM",
  "3:00 PM - 4:00 PM",
  "4:00 PM - 5:00 PM",
  "5:00 PM - 6:00 PM",
  "6:00 PM - 7:00 PM",
  "7:00 PM - 8:00 PM",
  "8:00 PM - 9:00 PM",
  "9:00 PM - 10:00 PM",
];

export default function TimeSlotPicker() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="bg-black p-4 rounded-lg max-w-md mx-auto border border-gray-500">
      <div className="grid grid-cols-2 gap-3">
        {timeSlots.map((slot, index) => (
          <button
            key={index}
            onClick={() => setSelected(slot)}
            className={`px-3 py-2 rounded-md border w-full h-12 text-sm font-medium transition 
              ${
                selected === slot
                  ? "bg-white text-black border-white"
                  : "bg-black text-white border-gray-600 hover:border-white"
              }`}
          >
            {slot}
          </button>
        ))}
      </div>
    </div>
  );
}



// eslint-disable-next-line react-refresh/only-export-components
export const multiTimeSlots: Slot[] = [
  { startTime: "10:00 AM", endTime: "11:00 AM" },
  { startTime: "11:00 AM", endTime: "12:00 PM" },
  { startTime: "12:00 PM", endTime: "1:00 PM" },
  { startTime: "1:00 PM", endTime: "2:00 PM" },
  { startTime: "2:00 PM", endTime: "3:00 PM" },
  { startTime: "3:00 PM", endTime: "4:00 PM" },
  { startTime: "4:00 PM", endTime: "5:00 PM" },
  { startTime: "5:00 PM", endTime: "6:00 PM" },
  { startTime: "6:00 PM", endTime: "7:00 PM" },
  { startTime: "7:00 PM", endTime: "8:00 PM" },
  { startTime: "8:00 PM", endTime: "9:00 PM" },
  { startTime: "9:00 PM", endTime: "10:00 PM" },
];
type MultiTimeSlotPickerProp = {
selected:Slot[]
  setSelectedDates: React.Dispatch<React.SetStateAction<{ date: string; time: Slot[] }[]>>;
 setSelected: React.Dispatch<React.SetStateAction<Slot[]>>;
};

export function MultiTimeSlotPicker({ setSelectedDates,setSelected,selected}: MultiTimeSlotPickerProp) {
  

   console.log("se",selected)
  const toggleSlot = (slot: Slot) => {
    setSelected(prev => {
    const exists = prev.some(
      s => s.startTime === slot.startTime && s.endTime === slot.endTime
    );

    if (exists) {
      return prev.filter(
        s => !(s.startTime === slot.startTime && s.endTime === slot.endTime)
      );
    } else {
      
      return [...prev, slot];
    }
  });
  setSelectedDates(prev => {
    return prev.map(dateEntry => {
      const slotExists = dateEntry.time.some(
        s => s.startTime === slot.startTime && s.endTime === slot.endTime
      );

      return {
        ...dateEntry,
        time: slotExists
          ? dateEntry.time.filter(s => !(s.startTime === slot.startTime && s.endTime === slot.endTime))
          : [...dateEntry.time, slot]
      };
    });
  });
};

  return (
    <div className="bg-black p-4 rounded-lg max-w-md mx-auto border border-gray-500 mt-8">
      <h3 className="text-white mb-3 w-full font-semibold">Select Time Slots for </h3>
      <div className="grid grid-cols-2 gap-3">
        {multiTimeSlots.map((slot, index) => (
          <button
            key={index}
            onClick={() => {toggleSlot(slot)}}
  className={`px-3 py-2 rounded-md border w-full h-12 text-sm font-medium transition
    ${selected.some(s => s.startTime === slot.startTime && s.endTime === slot.endTime)
      ? "bg-white text-black border-white"
      : "bg-black text-white border-gray-600 hover:border-white"
    }`}
          >

            {slot.startTime} - {slot.endTime}
          </button>
        ))}
      </div>
    </div>
  );
}