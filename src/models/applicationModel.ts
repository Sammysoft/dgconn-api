import { Schema, model, Document } from 'mongoose';

export interface IApplication extends Document {
    jobs: Schema.Types.ObjectId,
    paymentMethod: string,
    coverLetter: string,
    amount: number,
    account: Schema.Types.ObjectId,
    status: string
}

const applicationSchema = new Schema({
    jobs: { type: Schema.Types.ObjectId, ref: 'Jobs' },
    paymentMethod: { type: String, default: "milestone", enum: ["milestone", "project"] },
    coverLetter: { type: String },
    amount: { type: Number },
    account: { type: Schema.Types.ObjectId, ref: "AccountModel" },
    status: { type: String, default: "Pending" }
}, {
    timestamps: true
});

export const ApplicationModel = model('ApplicationModel', applicationSchema);