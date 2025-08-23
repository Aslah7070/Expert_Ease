

import { Schema, model } from 'mongoose';
import { IUser } from '../../interfaces/user.interface';
 

export const UserSchema = new Schema<IUser>(
  {
    email: { type: String },
    name: { type: String, required: true },
    password: { type: String },
    phone: { type: String },
    role: { type: String, enum: ['DEV','CLIENT','ADMIN'], default: 'CLIENT' },
    avatarUrl: { type: String },
    isActive: { type: Boolean, default: true },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
    resetToken :{type :String },
    resetTokenExpiry:{type:Date},
    // terms_version:{type:String,required: true},
    // terms_date:{type:Date,default: Date.now }
  },
  { timestamps: true }
);

export const UserModel = model<IUser>('User', UserSchema);