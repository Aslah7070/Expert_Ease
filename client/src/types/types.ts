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
      profileFile:File|null
      bannerFile?:File
}
export interface DecodedToken {
  _id: string;
  name: string;
  role: string;
  expertId?:string
}