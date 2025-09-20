import { model, Schema } from "mongoose";
import { IExpertSlots } from "../../interfaces/expert.interface";

export const ExpertSlotsSchema = new Schema<IExpertSlots>(
  {
    expertId: {
      type:Schema.Types.ObjectId,
      ref: "Expert",
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    slots: [
      {
        startTime: { type: String, required: true },
        endTime: { type: String, required: true },
        isBooked: { type: Boolean, default: false },
      },
    ],
  },
  { timestamps: true }
);
export const ExpertSlotsModal= model<IExpertSlots>("ExpertSlots", ExpertSlotsSchema);