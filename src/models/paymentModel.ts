import { Schema, model, Document } from 'mongoose';

export interface IPayment extends Document {
    account: Schema.Types.ObjectId,
    country: string,
    accountType: string,
    paymentMethod: string,
    fullName: string,
    bankName: string,
    bankAccountNumber: number,
    bankCountry: {
        code: string,
        name: string
    },
    swiftCode?: string,
}

const paymentSchema = new Schema<IPayment>({
    account: { type: Schema.Types.ObjectId, ref: "AccountModel" },
    country: { type: String, },
    accountType: {
        type: String, default: 'personal', enum: ["personal", "business"]
    },
    paymentMethod: { type: String, required: true },
    bankCountry: { code: String, name: String },
    bankAccountNumber: { type: Number, required: true },
    bankName: { type: String, required: true },
    swiftCode: { type: String }
}, { timestamps: true });

export const PaymentModel = model('Payments', paymentSchema);