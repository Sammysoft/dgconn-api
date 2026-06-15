import { Schema, model, Document } from 'mongoose';


export interface IProfile extends Document {
    account: Schema.Types.ObjectId;
    avatarUrl: string;
    role: 'employee' | 'employer' | 'buyer' | 'seller';
    createdAt: Date;
    updatedAt: Date;
}


const EmployeeProfileSchema = new Schema({
    about: { type: String },
    twitter: { type: String },
    linkedin: { type: String },
    skills: { type: String },
    rate: { type: String },
    widget: [{ type: String, enum: ["gmail", "gpt", "zoom", "microsoft", "marketplace", "chat"] }],
    earnings: { type: Number, default: 0 },
    hires: { type: Number, default: 0 },
    reviews: [{ type: Schema.Types.ObjectId, ref: 'ReviewModel' }]
});


const EmployerProfileSchema = new Schema({
    companyname: { type: String },
    companylink: { type: String },
    companydescription: { type: String },
    companylocation: { type: String },
    phonenumber: { type: String },
    reviews: [{ type: Schema.Types.ObjectId, ref: 'ReviewModel' }]
});


const BuyerProfileSchema = new Schema({
    preferences: [{ type: String }],
    purchaseHistory: [{ type: String }],
});


const SellerProfileSchema = new Schema({
    storeName: { type: String },
    storeUrl: { type: String },
    rating: { type: Number, default: 0 },
    productsListed: { type: Number, default: 0 },
    products: [{ type: Schema.Types.ObjectId, ref: 'ProductModel' }]
});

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


export const ProfileModel = model<IProfile>('Profile', profileSchema);


export const EmployeeProfileModel = ProfileModel.discriminator('employee', EmployeeProfileSchema);
export const EmployerProfileModel = ProfileModel.discriminator('employer', EmployerProfileSchema);
export const BuyerProfileModel = ProfileModel.discriminator('buyer', BuyerProfileSchema);
export const SellerProfileModel = ProfileModel.discriminator('seller', SellerProfileSchema);

