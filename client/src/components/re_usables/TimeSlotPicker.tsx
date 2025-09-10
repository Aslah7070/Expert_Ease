import { useState } from "react";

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
