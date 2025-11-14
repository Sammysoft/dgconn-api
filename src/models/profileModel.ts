import { Schema, model, Document } from 'mongoose';

// -------------------
// Base Interface
// -------------------
export interface IProfile extends Document {
    account: Schema.Types.ObjectId;
    avatarUrl: string;
    role: 'employee' | 'employer' | 'buyer' | 'seller';
    createdAt: Date;
    updatedAt: Date;
}

// -------------------
// Employee Profile Fields
// -------------------
const EmployeeProfileSchema = new Schema({
    about: { type: String },
    twitter: { type: String },
    linkedin: { type: String },
    skills: { type: String },
    rate: { type: String },
});

// -------------------
// Employer Profile Fields
// -------------------
const EmployerProfileSchema = new Schema({
    companyname: { type: String },
    companylink: { type: String },
    companydescription: { type: String },
    companylocation: { type: String },
    phonenumber: { type: String }
});

// -------------------
// Buyer Profile Fields
// -------------------
const BuyerProfileSchema = new Schema({
    preferences: [{ type: String }],
    purchaseHistory: [{ type: String }],
});

// -------------------
// Seller Profile Fields
// -------------------
const SellerProfileSchema = new Schema({
    storeName: { type: String },
    storeUrl: { type: String },
    rating: { type: Number, default: 0 },
    productsListed: { type: Number, default: 0 },
});

// -------------------
// Base Profile Schema
// -------------------
const profileSchema = new Schema<IProfile>(
    {
        account: { type: Schema.Types.ObjectId, ref: 'AccountModel', required: true },
        avatarUrl: { type: String, default: '' },
        role: {
            type: String,
            required: true,
            enum: ['employee', 'employer', 'buyer', 'seller'],
        },
    },
    {
        timestamps: true,
        discriminatorKey: 'role',
    }
);

// -------------------
// Base Model
// -------------------
export const ProfileModel = model<IProfile>('Profile', profileSchema);

// -------------------
// Discriminators for Each Role
// -------------------
export const EmployeeProfileModel = ProfileModel.discriminator('employee', EmployeeProfileSchema);
export const EmployerProfileModel = ProfileModel.discriminator('employer', EmployerProfileSchema);
export const BuyerProfileModel = ProfileModel.discriminator('buyer', BuyerProfileSchema);
export const SellerProfileModel = ProfileModel.discriminator('seller', SellerProfileSchema);

