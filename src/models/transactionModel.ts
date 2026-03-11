import { Schema, model, Document } from 'mongoose';

export interface ITransaction extends Document {
    account: Schema.Types.ObjectId,
    amount: number,
    status: string,
    transactionId: string,
    paymentMethod: string
}

const transactionSchema = new Schema<ITransaction>({
    account: { type: Schema.Types.ObjectId, ref: "AccountModel" },
    amount: { type: Number, default: 0 },
    status: { type: String, enum: ["pending", 'declined', 'delivered'] },
    transactionId: { type: String },
    paymentMethod: { type: String }
}, { timestamps: true });

export const TransactionModel = model('Transactions', transactionSchema);