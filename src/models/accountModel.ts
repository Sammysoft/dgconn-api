import mongoose, { Document, Schema } from "mongoose";


export interface IAccount extends Document {
    fullname: string;
    email: string;
    phonenumber: number;
    password: string;
    isVerified: boolean;
    createdAt: Date;
    otpCode?: number;
    profile?: Schema.Types.ObjectId;
    lastOtpGenerated?: Date;
    updatedAt: Date;
    role?: string;
    payment?: Schema.Types.ObjectId;
    updateOtpIfExpired: () => Promise<boolean>;
}


const accountModelSchema = new Schema<IAccount>({
    fullname: {
        type: String,
        required: true,
        trim: true,
    },
    profile: { type: Schema.Types.ObjectId, ref: 'Profile' },
    role: {
        type: String,
        enum: ['employee', 'employer', 'buyer', 'seller'],
        default: 'employee',
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    phonenumber: {
        type: Number,
        trim: true,
    },
    payment: {
        type: Schema.Types.ObjectId, ref: "PaymentModel"
    },
    password: {
        type: String,
        required: true,
        minlength: 6,
    },
    isVerified: {
        type: Boolean,
        default: false,
    },
    otpCode: {
        type: Number,
    },
    lastOtpGenerated: {
        type: Date,
        default: Date.now,
    },
}, { timestamps: true });

const generateOtp = () => Math.floor(1000 + Math.random() * 9000);


accountModelSchema.pre<IAccount>("save", function (next) {
    if (!this.otpCode) {
        this.otpCode = generateOtp();
        this.lastOtpGenerated = new Date();
    }
    next();
});

accountModelSchema.methods.updateOtpIfExpired = async function () {
    const currentTime = Date.now();
    const fiveMinutes = 1 * 60 * 1000;

    if (currentTime - this.lastOtpGenerated > fiveMinutes) {
        this.otpCode = generateOtp();
        this.lastOtpGenerated = currentTime;
        await this.save();
        return false;
    } else {
        this.otpCode = generateOtp();
        this.lastOtpGenerated = currentTime;
        await this.save();
        return true;
    }
};

export const AccountModel = mongoose.model<IAccount>("AccountModel", accountModelSchema);
