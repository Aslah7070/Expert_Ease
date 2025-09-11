import { model, Schema } from "mongoose";
import { IExpert } from "../../interfaces/expert.interface";

export const ExpertSchema = new Schema<IExpert>(
  {
    email: { type: String, required: true },
    firstName: {type:String,required:true},
    lastName: {type:String},
    phone: {type:String,required:true},
    profileImage: {type:String ,required:true},
    bannerImage: {type:String},
    profession: {type:String},
    location: {type:String},
    experience: { type: Number, default: 0 },
    about: {type:String},
    role:{type:String,default:"DEV"},
      approval: {
    type: String,
    enum: ["pending","inactive", "approved", "rejected"],
    default: "inactive", 
  },
    skills: [String],
    languages: [String],

 userId:{ type:Schema.Types.ObjectId, ref: 'User' },
  termsVersion: { type: String, required: true, default: "1.0.0" },
privacyVersion: { type: String, required: true, default: "1.0.0" },
agreedAt: { type: Date, default: Date.now },
isVerified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const ExpertModal= model<IExpert>("Expert", ExpertSchema);