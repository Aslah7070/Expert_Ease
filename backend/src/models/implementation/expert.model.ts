import { model, Schema } from "mongoose";
import { IExpert } from "../../interfaces/expert.interface";

export const ExpertSchema = new Schema<IExpert>(
  {
    email: { type: String, required: true },
    password: { type: String, required: true },

    firstName: String,
    lastName: String,
    phone: String,
    profileImage: String,
    profession: String,
    location: String,
    experience: { type: Number, default: 0 },
    about: String,

    skills: [String],
    languages: [String],

 
    termsVersion: { type: String, required: true },
    privacyVersion: { type: String, required: true },
    agreedAt: { type: Date, default: Date.now },


    isVerified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const ExpertModal= model<IExpert>("Expert", ExpertSchema);