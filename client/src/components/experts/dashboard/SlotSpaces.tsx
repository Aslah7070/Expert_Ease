import { formatDateToIST } from "../../../lib/utils/formatDate.util";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../../ui/Carousel";
import { Card, CardContent } from "../../ui/Card";

type Slot = {
  _id: string;
  startTime: string;
  endTime: string;
  isBooked: boolean;
};

type SlotCardProps = {
  date: string;
  slots: Slot[];
  visibleCount?: number;
};

export default function SlotCard({ date, slots }: SlotCardProps) {
  return (
    <div className="w-full max-w-2xl bg-white shadow-md rounded-xl p-4 border border-gray-200">
      {/* Date */}
      <h3 className="text-lg font-semibold text-gray-800 border-b pb-2 mb-3">
        {formatDateToIST(date)}
      </h3>

      {slots.length > 0 ? (
        <div className="flex justify-center">
          <Carousel className="w-38 h-12 flex justify-center ">
            <CarouselContent>
              {slots.map((slot, index) => (
                <CarouselItem key={index}>
                  <div className="p-1 ">
                    <Card>
                      <CardContent className="flex h-6 items-center justify-center p-5">
                        <div
                          key={slot._id}
                          className={`flex items-center justify-center  bg-transparent py-2  whitespace-nowrap ${
                            slot.isBooked
                              ? "bg-gray-100 border-gray-300 text-gray-400"
                              : "bg-blue-50 border-blue-300 text-blue-700"
                          }`}
                        >
                          <span className="font-medium text-sm">
                            {slot.startTime} - {slot.endTime}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      ) : (
        <p className="text-gray-500 text-sm">No slots available</p>
      )}
    </div>
  );
}
