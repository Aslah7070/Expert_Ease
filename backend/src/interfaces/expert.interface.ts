import { Document } from "mongoose";

export interface IAgreement {
  termsVersion: string;
  privacyVersion: string;
  agreedAt?: Date; 
}

export interface IExpert extends Document {
  email: string;
  password: string;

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

 termsVersion:string
 privacyVersion:string
 agreedAt:Date

  isVerified: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}
