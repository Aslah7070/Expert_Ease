import { Document, PopulateOptions } from 'mongoose';

export interface IUser extends Document {
  _id: string;
  email: string;
  name: string;
  password: string;
  phone: string;
  role: 'DEV' | 'CLIENT' | 'ADMIN';
  avatarUrl: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  resetToken: string;
  resetTokenExpiry: Date;
  // terms_version:string;
  // terms_date:Date;
}

export interface IBaseRepository<T extends Document> {
  create(data: Partial<T>): Promise<T>;
  findById(id: string): Promise<T | null>;
  findAll(query?: Record<string, any>): Promise<T[]>;
  findOne(query: Record<string, any>): Promise<T | null>;
  update(id: string, data: Partial<T>): Promise<T | null>;
  delete(id: string): Promise<T | null>;
  findByIdAndPopulate(
    id: string,
    populateFields: (string | PopulateOptions)[]
  ): Promise<T | null>;
}

export interface ISignUp{
    name:string,
    password:string,
    email:string,
    phone:string

}
