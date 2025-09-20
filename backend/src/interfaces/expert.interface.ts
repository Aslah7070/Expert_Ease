import { Document, Types } from "mongoose";
import { IUser } from "./user.interface";

export interface IAgreement {
  termsVersion: string;
  privacyVersion: string;
  agreedAt?: Date; 
}

export interface IExpert extends Document {
  _id:Types.ObjectId|string;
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
userId:Types.ObjectId|IUser
 termsVersion:string
 privacyVersion:string
 agreedAt:Date
role:string
  isVerified: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}



export interface IExpertSlots extends Document {
  expertId:Types.ObjectId; 
  date: Date;                        
  slots: {
    startTime: string;               
    endTime: string;                   
    isBooked: boolean;              
  }[];
}