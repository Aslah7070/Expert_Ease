
import {
  DrawerHeader,
  DrawerTitle,
} from "../ui/drawer";
import { BookingCalendar } from "../re_usables/calender";
import TimeSlotPicker from "../re_usables/TimeSlotPicker";

const BookingDrower = () => {
  return (
    <div className=" w-full">
      <DrawerHeader>
        <DrawerTitle className="text-white">Schedule Your Session</DrawerTitle>
        {/* <DrawerDescription className="text-white">
          Choose a time and confirm your booking.
        </DrawerDescription> */}
      </DrawerHeader>
      <div className="p-4 pb-0 ">
        <div className="mt- h-[120px] ">
          <div className="flex justify-center space-x-6 h-96">
            <div className="h-full space-y-4">
              {" "}
              <BookingCalendar />
              <button className="w-full py-1 rounded-md bg-white text-red-800 border border-red-700">
                Cancel
              </button>
            </div>

            <div className="h-full space-y-4">
              <TimeSlotPicker />
              <button className="w-full py-1 rounded-md bg-green-800 text-white">
                Continue
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingDrower;
