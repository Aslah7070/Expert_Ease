import type { Slot } from "../components/re_usables/TimeSlotPicker"

export  interface ISignUp{
    name:string
    email:string
    password:string
    phone:string
}
export interface ILogin{
  email:string
  password:string
}
export interface IUser{
  _id: string;  
  email?: string;       
  name: string;
  password?: string;      
  phone?: string;
  role: "DEV" | "CLIENT" | "ADMIN";
  avatarUrl?: string;
  isActive: boolean;
  createdAt: string;        
  updatedAt: string;
  resetToken?: string;    
  resetTokenExpiry?: string
}
export interface IExpertSignUp{
     firstName:string,
      lastName: string,
      phone:string,
      profession:string,
      location:string,
      experience:string,
      about:string,
      skills:string[],
      languages:string[],
      termsVersion:string,
      privacyVersion:string,
      profileImage:File|null
      bannerImage?:File
}

export interface IExpert {
  _id: string;
  payment:number
  firstName: string;
  lastName: string;
  profileImage:string;
  bannerImage:string;
  phone: string;
  profession: string;
  location: string;
  experience: string;
  about: string;
  skills: string[];
  languages: string[];
  termsVersion: string;
  privacyVersion: string;
  userId: IUser;   
  createdAt: string;
  updatedAt: string;
}

export interface DecodedToken {
  _id: string;
  name: string;
  role: string;
  expertId?:string
}


export interface ExpertDaySlot {
  _id: string;
  expertId: string;
  date: string; 
  slots: Slot[];
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface InnerSlot {
  _id: string;
  startTime: string;
  endTime: string;
  isBooked: boolean;
}
export interface SlotDate {
  _id: string;
  expertId: string;
  date: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
  slots: InnerSlot[];
}