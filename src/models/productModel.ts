import { model, Schema, Document } from "mongoose";


export interface IProduct extends Document {
    account: Schema.Types.ObjectId,
    name: string,
    category: string,
    description: string,
    price: number,
    discount: number,
    images: string[],
    size: string,
    color: string,
    status: string
}

const productSchema = new Schema<IProduct>({
    account: { type: Schema.Types.ObjectId, ref: "AccountModel" },
    name: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String },
    price: { type: Number, default: 0 },
    discount: { type: Number, default: 0 },
    images: [{ type: String }],
    size: { type: String },
    color: { type: String },
    status: { type: String, default: "sales", enum: ['sales', 'out_of_stock'] }
}, {
    timestamps: true
});


export const ProductModel = model("ProductModel", productSchema);
