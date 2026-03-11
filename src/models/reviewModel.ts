import { Schema, model, Document } from 'mongoose';

export interface IReview extends Document {
    stars: number,
    comment: string,
    account: Schema.Types.ObjectId,
    commentId: Schema.Types.ObjectId
}


const reviewSchema = new Schema({
    stars: { type: Number, default: 1 },
    comment: { type: String, required: true },
    account: { type: Schema.Types.ObjectId, ref: "AccountModel" },
    commentId: { type: Schema.Types.ObjectId, ref: "AccountModel" }
}, {
    timestamps: true
});

export const ReviewModel = model<IReview>("ReviewModel", reviewSchema);