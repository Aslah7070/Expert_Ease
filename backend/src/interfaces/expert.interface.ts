import { Document, Types } from "mongoose";

export interface IAgreement {
  termsVersion: string;
  privacyVersion: string;
  agreedAt?: Date; 
}

export interface IExpert extends Document {
  email: string;
  password: string;
approval:"pending"|"rejected"|"success"|"inactive"
  firstName: string;
  lastName?: string;
  phone: string;
  profileImage: string;
  profession?: string;
  location?: string;
  experience: number;
  about?: string;
bannerImage:string
  skills: string[];
  languages: string[];
userId:Types.ObjectId
 termsVersion:string
 privacyVersion:string
 agreedAt:Date
role:string
  isVerified: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}
